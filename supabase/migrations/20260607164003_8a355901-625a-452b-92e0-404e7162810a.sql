
-- ============== ENUMS ==============
CREATE TYPE public.app_role AS ENUM ('admin', 'user');
CREATE TYPE public.listing_type AS ENUM ('sale', 'rent');
CREATE TYPE public.property_status AS ENUM ('available', 'pending', 'sold');
CREATE TYPE public.lead_source AS ENUM ('property', 'contact', 'sell', 'valuation', 'home');
CREATE TYPE public.lead_status AS ENUM ('new', 'contacted', 'interested', 'closed_won', 'closed_lost');

-- ============== UTILITY ==============
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$ BEGIN NEW.updated_at = now(); RETURN NEW; END; $$
LANGUAGE plpgsql SET search_path = public;

-- ============== PROFILES ==============
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT,
  avatar_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE ON public.profiles TO authenticated;
GRANT ALL ON public.profiles TO service_role;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Profiles viewable by owner" ON public.profiles FOR SELECT TO authenticated USING (auth.uid() = id);
CREATE POLICY "Profiles updatable by owner" ON public.profiles FOR UPDATE TO authenticated USING (auth.uid() = id);

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name) VALUES (NEW.id, COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.email));
  RETURN NEW;
END; $$;
CREATE TRIGGER on_auth_user_created AFTER INSERT ON auth.users FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ============== USER ROLES ==============
CREATE TABLE public.user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role public.app_role NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (user_id, role)
);
GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role public.app_role)
RETURNS BOOLEAN LANGUAGE SQL STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role)
$$;

CREATE POLICY "Users view their own roles" ON public.user_roles FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Admins view all roles" ON public.user_roles FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));

-- ============== SITE SETTINGS (single-row tenant config) ==============
CREATE TABLE public.site_settings (
  id INT PRIMARY KEY DEFAULT 1,
  agent_name TEXT NOT NULL DEFAULT 'Sarah Johnson Real Estate',
  agent_tagline TEXT NOT NULL DEFAULT 'Sydney Property Specialist',
  agent_bio TEXT NOT NULL DEFAULT 'With over a decade of experience guiding buyers and sellers across Sydney''s most coveted suburbs, I bring market mastery, discretion, and a personal touch to every transaction.',
  agent_photo TEXT,
  logo_url TEXT,
  primary_color TEXT NOT NULL DEFAULT '#0A0A0A',
  accent_color TEXT NOT NULL DEFAULT '#C9A961',
  phone TEXT NOT NULL DEFAULT '+61 2 8000 0100',
  email TEXT NOT NULL DEFAULT 'sarah@sarahjohnson.realestate',
  whatsapp_number TEXT NOT NULL DEFAULT '61400000100',
  address TEXT NOT NULL DEFAULT 'Level 12, 1 Martin Place, Sydney NSW 2000',
  city TEXT NOT NULL DEFAULT 'Sydney',
  map_lat NUMERIC NOT NULL DEFAULT -33.8688,
  map_lng NUMERIC NOT NULL DEFAULT 151.2093,
  google_place_id TEXT,
  instagram_url TEXT DEFAULT 'https://instagram.com/',
  facebook_url TEXT DEFAULT 'https://facebook.com/',
  linkedin_url TEXT DEFAULT 'https://linkedin.com/',
  hero_image TEXT,
  stat_properties_sold INT NOT NULL DEFAULT 240,
  stat_happy_clients INT NOT NULL DEFAULT 380,
  stat_years_experience INT NOT NULL DEFAULT 12,
  stat_volume_million INT NOT NULL DEFAULT 620,
  CONSTRAINT only_one_row CHECK (id = 1),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.site_settings TO anon, authenticated;
GRANT ALL ON public.site_settings TO service_role;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can view site settings" ON public.site_settings FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Admins can update site settings" ON public.site_settings FOR UPDATE TO authenticated USING (public.has_role(auth.uid(),'admin'));
CREATE POLICY "Admins can insert site settings" ON public.site_settings FOR INSERT TO authenticated WITH CHECK (public.has_role(auth.uid(),'admin'));
CREATE TRIGGER update_site_settings_updated_at BEFORE UPDATE ON public.site_settings FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
INSERT INTO public.site_settings (id) VALUES (1);

-- ============== NEIGHBORHOODS ==============
CREATE TABLE public.neighborhoods (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  city TEXT NOT NULL DEFAULT 'Sydney',
  description TEXT NOT NULL,
  hero_image TEXT NOT NULL,
  median_price NUMERIC,
  properties_count INT DEFAULT 0,
  featured BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.neighborhoods TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.neighborhoods TO authenticated;
GRANT ALL ON public.neighborhoods TO service_role;
ALTER TABLE public.neighborhoods ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public can view neighborhoods" ON public.neighborhoods FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Admins manage neighborhoods" ON public.neighborhoods FOR ALL TO authenticated USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));

-- ============== PROPERTIES ==============
CREATE TABLE public.properties (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  location TEXT NOT NULL,
  city TEXT NOT NULL DEFAULT 'Sydney',
  country TEXT NOT NULL DEFAULT 'Australia',
  neighborhood_slug TEXT REFERENCES public.neighborhoods(slug) ON DELETE SET NULL,
  price NUMERIC NOT NULL,
  bedrooms INT NOT NULL DEFAULT 0,
  bathrooms INT NOT NULL DEFAULT 0,
  area NUMERIC NOT NULL DEFAULT 0,
  property_type TEXT NOT NULL DEFAULT 'House',
  listing_type public.listing_type NOT NULL DEFAULT 'sale',
  status public.property_status NOT NULL DEFAULT 'available',
  images JSONB NOT NULL DEFAULT '[]'::jsonb,
  features JSONB NOT NULL DEFAULT '[]'::jsonb,
  lat NUMERIC,
  lng NUMERIC,
  featured BOOLEAN NOT NULL DEFAULT false,
  sold_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.properties TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.properties TO authenticated;
GRANT ALL ON public.properties TO service_role;
ALTER TABLE public.properties ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public can view properties" ON public.properties FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Admins manage properties" ON public.properties FOR ALL TO authenticated USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));
CREATE TRIGGER update_properties_updated_at BEFORE UPDATE ON public.properties FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE INDEX idx_properties_featured ON public.properties(featured);
CREATE INDEX idx_properties_listing_type ON public.properties(listing_type);
CREATE INDEX idx_properties_neighborhood ON public.properties(neighborhood_slug);

-- ============== RECENT SALES ==============
CREATE TABLE public.recent_sales (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  property_id UUID REFERENCES public.properties(id) ON DELETE SET NULL,
  address TEXT NOT NULL,
  city TEXT NOT NULL DEFAULT 'Sydney',
  price NUMERIC NOT NULL,
  sold_at DATE NOT NULL DEFAULT CURRENT_DATE,
  image TEXT NOT NULL,
  beds INT DEFAULT 0,
  baths INT DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.recent_sales TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.recent_sales TO authenticated;
GRANT ALL ON public.recent_sales TO service_role;
ALTER TABLE public.recent_sales ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public view recent sales" ON public.recent_sales FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Admins manage recent sales" ON public.recent_sales FOR ALL TO authenticated USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));

-- ============== TESTIMONIALS ==============
CREATE TABLE public.testimonials (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name TEXT NOT NULL,
  customer_role TEXT,
  image TEXT,
  review TEXT NOT NULL,
  rating INT NOT NULL DEFAULT 5 CHECK (rating BETWEEN 1 AND 5),
  featured BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.testimonials TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.testimonials TO authenticated;
GRANT ALL ON public.testimonials TO service_role;
ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public view testimonials" ON public.testimonials FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Admins manage testimonials" ON public.testimonials FOR ALL TO authenticated USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));

-- ============== LEADS ==============
CREATE TABLE public.leads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL CHECK (char_length(name) BETWEEN 1 AND 120),
  email TEXT NOT NULL CHECK (char_length(email) BETWEEN 3 AND 255),
  phone TEXT CHECK (phone IS NULL OR char_length(phone) <= 40),
  message TEXT NOT NULL CHECK (char_length(message) BETWEEN 1 AND 2000),
  source public.lead_source NOT NULL DEFAULT 'contact',
  property_id UUID REFERENCES public.properties(id) ON DELETE SET NULL,
  status public.lead_status NOT NULL DEFAULT 'new',
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT INSERT ON public.leads TO anon, authenticated;
GRANT SELECT, UPDATE, DELETE ON public.leads TO authenticated;
GRANT ALL ON public.leads TO service_role;
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can submit a lead" ON public.leads FOR INSERT TO anon, authenticated WITH CHECK (true);
CREATE POLICY "Admins view leads" ON public.leads FOR SELECT TO authenticated USING (public.has_role(auth.uid(),'admin'));
CREATE POLICY "Admins update leads" ON public.leads FOR UPDATE TO authenticated USING (public.has_role(auth.uid(),'admin'));
CREATE POLICY "Admins delete leads" ON public.leads FOR DELETE TO authenticated USING (public.has_role(auth.uid(),'admin'));
CREATE TRIGGER update_leads_updated_at BEFORE UPDATE ON public.leads FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE INDEX idx_leads_status ON public.leads(status);
CREATE INDEX idx_leads_created_at ON public.leads(created_at DESC);

-- ============== LEAD ACTIVITY ==============
CREATE TABLE public.lead_activity (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_id UUID NOT NULL REFERENCES public.leads(id) ON DELETE CASCADE,
  type TEXT NOT NULL DEFAULT 'note',
  note TEXT NOT NULL,
  created_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT ON public.lead_activity TO authenticated;
GRANT ALL ON public.lead_activity TO service_role;
ALTER TABLE public.lead_activity ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins view lead activity" ON public.lead_activity FOR SELECT TO authenticated USING (public.has_role(auth.uid(),'admin'));
CREATE POLICY "Admins add lead activity" ON public.lead_activity FOR INSERT TO authenticated WITH CHECK (public.has_role(auth.uid(),'admin'));

-- ============== HELPER FOR LEADS DASHBOARD ==============
CREATE OR REPLACE FUNCTION public.lead_dashboard_stats()
RETURNS TABLE (total BIGINT, new_today BIGINT, contacted BIGINT, interested BIGINT, closed_won BIGINT)
LANGUAGE SQL STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT
    COUNT(*)::BIGINT,
    COUNT(*) FILTER (WHERE created_at >= date_trunc('day', now()))::BIGINT,
    COUNT(*) FILTER (WHERE status = 'contacted')::BIGINT,
    COUNT(*) FILTER (WHERE status = 'interested')::BIGINT,
    COUNT(*) FILTER (WHERE status = 'closed_won')::BIGINT
  FROM public.leads
  WHERE public.has_role(auth.uid(), 'admin');
$$;
GRANT EXECUTE ON FUNCTION public.lead_dashboard_stats() TO authenticated;

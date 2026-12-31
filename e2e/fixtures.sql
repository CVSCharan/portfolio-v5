-- Only run against a fresh isolated portfolio_test database created from the contract.
BEGIN;
DO $guard$
BEGIN
  IF current_database() <> 'portfolio_test' OR current_user <> 'portfolio_local'
      OR COALESCE(current_setting('neon.project_id', true), '') <> ''
      OR EXISTS (SELECT FROM public.project)
      OR EXISTS (SELECT FROM public.admin)
      OR EXISTS (SELECT FROM public."user") THEN
    RAISE EXCEPTION 'Expected a new, empty local portfolio test database';
  END IF;
END $guard$;
INSERT INTO public.project (title,slug,description,"techStack","isActive","isFeatured","isExperiment",category) VALUES
('Test assistant','ai-rag-chatbot','Local project for verifying navigation',ARRAY['TypeScript','Python'],true,true,false,'Full Stack'),
('Test menu','qr-digital-menu','Local application fixture',ARRAY['React','TypeScript'],true,true,false,'Web'),
('Test shortener','url-shortener-monolith','Sample project detail',ARRAY['Python'],true,true,false,'Backend'),
('Sample archive','local-test','Synthetic archive fixture',ARRAY['Rust'],true,false,false,'Web'),
('Hidden project','hidden-test','Should be excluded',ARRAY['Ruby'],false,false,false,'Web'),
('Lab prototype','lab-test','Experiment',ARRAY['Python'],true,false,true,'AI');
INSERT INTO public.skill (name,level,categories) VALUES ('TypeScript',90,'{Frontend,Languages}'),('Postgres',88,'{Database}');
INSERT INTO public.experience (title,company,period,description) VALUES ('Senior Data Analyst','Local Org','2024 - Present','Synthetic portfolio test experience.');
INSERT INTO public.education (degree,institution,period) VALUES ('BS Computer Science','Local University','2020');
INSERT INTO public."blogPost" (title,slug,content,excerpt,published,tags) VALUES ('Audit blog example','test-post','## Local notes\n\nA local article about safe development fixtures.','Synthetic test article',true,'{Next}'),('Hidden post','hidden-test','Draft','Draft',false,'{}');
INSERT INTO public.certification (title,issuer,date) VALUES ('Local Certificate','Synthetic Organization','2025');
COMMIT;

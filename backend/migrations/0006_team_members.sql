CREATE TABLE team_members (
  id TEXT PRIMARY KEY NOT NULL,
  name TEXT NOT NULL,
  job_title TEXT NOT NULL DEFAULT '',
  phone TEXT NOT NULL,
  profile_image_key TEXT,
  role TEXT NOT NULL CHECK (role IN ('owner', 'employee')),
  created_at TEXT NOT NULL,
  CHECK ((role = 'owner' AND id = 'owner') OR role = 'employee')
);

CREATE UNIQUE INDEX team_members_single_owner_idx
  ON team_members (role)
  WHERE role = 'owner';

INSERT INTO team_members
  (id, name, job_title, phone, profile_image_key, role, created_at)
VALUES
  ('owner', 'Mustapha Jallow', 'Owner', '', NULL, 'owner', strftime('%Y-%m-%dT%H:%M:%fZ', 'now'));

INSERT INTO team_members
  (id, name, job_title, phone, profile_image_key, role, created_at)
VALUES
  ('worker-01-lamin-saidy', 'Lamin Saidy', 'Worker', '', NULL, 'employee', strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  ('worker-02-awa-sarr', 'Awa Sarr', 'Worker', '', NULL, 'employee', strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  ('worker-03-kabba-jane', 'Kabba Jane', 'Worker', '', NULL, 'employee', strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  ('worker-04-mady-jane', 'Mady Jane', 'Worker', '', NULL, 'employee', strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  ('worker-05-yankuba-suwareh', 'Yankuba Suwareh', 'Worker', '', NULL, 'employee', strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  ('worker-06-kanni-susso', 'Kanni Susso', 'Worker', '', NULL, 'employee', strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  ('worker-07-kaddy-camara', 'Kaddy Camara', 'Worker', '', NULL, 'employee', strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  ('worker-08-ndey-jammeh', 'Ndey Jammeh', 'Worker', '', NULL, 'employee', strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  ('worker-09-bintou-barry', 'Bintou Barry', 'Worker', '', NULL, 'employee', strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  ('worker-10-kaddy-sanyang', 'Kaddy Sanyang', 'Worker', '', NULL, 'employee', strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  ('worker-11-abubacarr-ceesay', 'Abubacarr Ceesay', 'Worker', '', NULL, 'employee', strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  ('worker-12-fulaymata-kassama', 'Fulaymata Kassama', 'Worker', '', NULL, 'employee', strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  ('worker-13-kaddy-saidy', 'Kaddy Saidy', 'Worker', '', NULL, 'employee', strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  ('worker-14-nyima-ngum', 'Nyima Ngum', 'Worker', '', NULL, 'employee', strftime('%Y-%m-%dT%H:%M:%fZ', 'now'));

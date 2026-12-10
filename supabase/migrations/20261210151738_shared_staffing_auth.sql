-- Recognition uses Bright Harbor Staffing Auth while retaining its own data project.
-- The pending-request UUID now comes from the Staffing Auth project.
alter table public.signup_requests drop constraint signup_requests_user_id_fkey;

alter table classes enable row level security;
alter table bookings enable row level security;
alter table profiles enable row level security;

create table staff (user_id uuid primary key references auth.users(id));
alter table staff enable row level security;

create policy "anyone can read classes" on classes for select using (true);
create policy "staff manage classes" on classes for all using (exists (select 1 from staff where user_id = auth.uid()));

create policy "users see their bookings" on bookings for select using (user_id = auth.uid());
create policy "users book for themselves" on bookings for insert with check (user_id = auth.uid());

create policy "users see their profile" on profiles for select using (id = auth.uid());
create policy "users edit their profile" on profiles for update using (id = auth.uid());

create policy "staff read staff" on staff for select using (user_id = auth.uid());

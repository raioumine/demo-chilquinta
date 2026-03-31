-- =============================================================
-- Liderazgo 360 - Supabase Database Schema
-- =============================================================

-- 1. Users table (45 people in the leadership program)
create table users (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  name text not null,
  role text not null,           -- job title / position
  department text not null,
  is_admin boolean default false,
  created_at timestamptz default now()
);

-- 2. Evaluation cycles (reusable for multiple cohorts)
create table evaluation_cycles (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text,
  start_date date not null,
  end_date date not null,
  status text default 'active' check (status in ('draft', 'active', 'closed')),
  created_at timestamptz default now()
);

-- 3. Questions bank
create table questions (
  id serial primary key,
  category text not null,       -- 'vision_estrategica', 'inteligencia_emocional', 'mentoring', 'ejecucion_agilidad', 'comunicacion_impacto'
  text text not null,
  order_index int not null,
  cycle_id uuid references evaluation_cycles(id) on delete cascade
);

-- 4. Evaluation assignments (who evaluates whom)
create table evaluation_assignments (
  id uuid primary key default gen_random_uuid(),
  cycle_id uuid references evaluation_cycles(id) on delete cascade not null,
  evaluator_id uuid references users(id) on delete cascade not null,
  evaluatee_id uuid references users(id) on delete cascade not null,
  type text not null check (type in ('self', 'boss', 'peer')),
  status text default 'pending' check (status in ('pending', 'in_progress', 'completed')),
  completed_at timestamptz,
  created_at timestamptz default now(),
  unique(cycle_id, evaluator_id, evaluatee_id, type)
);

-- 5. Individual answers
create table answers (
  id uuid primary key default gen_random_uuid(),
  assignment_id uuid references evaluation_assignments(id) on delete cascade not null,
  question_id int references questions(id) on delete cascade not null,
  value int not null check (value between 1 and 5),
  created_at timestamptz default now(),
  unique(assignment_id, question_id)
);

-- =============================================================
-- Indexes for common queries
-- =============================================================
create index idx_assignments_evaluator on evaluation_assignments(evaluator_id);
create index idx_assignments_evaluatee on evaluation_assignments(evaluatee_id);
create index idx_assignments_cycle on evaluation_assignments(cycle_id);
create index idx_answers_assignment on answers(assignment_id);
create index idx_questions_cycle on questions(cycle_id);

-- =============================================================
-- Row Level Security
-- =============================================================
alter table users enable row level security;
alter table evaluation_cycles enable row level security;
alter table questions enable row level security;
alter table evaluation_assignments enable row level security;
alter table answers enable row level security;

-- Evaluation cycles: readable by all authenticated users
create policy "Authenticated users can read cycles"
  on evaluation_cycles for select
  using (auth.role() = 'authenticated');

-- Questions: readable by all authenticated users
create policy "Authenticated users can read questions"
  on questions for select
  using (auth.role() = 'authenticated');

-- Users: can read own profile
create policy "Users can read own profile"
  on users for select
  using (auth.uid() = id);

-- Users: admins can read all
create policy "Admins can read all users"
  on users for select
  using (
    exists (select 1 from users where id = auth.uid() and is_admin = true)
  );

-- Assignments: evaluators see their own
create policy "Users see own assignments"
  on evaluation_assignments for select
  using (evaluator_id = auth.uid());

-- Assignments: evaluatees see evaluations about them (for results)
create policy "Users see evaluations about them"
  on evaluation_assignments for select
  using (evaluatee_id = auth.uid());

-- Assignments: admins see all
create policy "Admins see all assignments"
  on evaluation_assignments for select
  using (
    exists (select 1 from users where id = auth.uid() and is_admin = true)
  );

-- Assignments: evaluators can update status of their own
create policy "Users update own assignments"
  on evaluation_assignments for update
  using (evaluator_id = auth.uid());

-- Answers: evaluators manage their own answers
create policy "Users manage own answers"
  on answers for all
  using (
    exists (
      select 1 from evaluation_assignments
      where id = answers.assignment_id
        and evaluator_id = auth.uid()
    )
  );

-- Answers: admins can read all answers
create policy "Admins read all answers"
  on answers for select
  using (
    exists (select 1 from users where id = auth.uid() and is_admin = true)
  );

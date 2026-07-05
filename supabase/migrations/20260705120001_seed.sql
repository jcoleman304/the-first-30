-- Placeholder content for build/testing. Real audio (Karen's messages) is recorded
-- separately and uploaded to the `audio` bucket; then set each audio_path to its
-- storage key (e.g. 'program/day-01.mp3'). Copy here is warm, present-tense, and
-- contains NO medical advice, medication, withdrawal, or substance information (spec §2).
-- Run AFTER 0001_init.sql. Safe to re-run (upserts).

-- ---------------------------------------------------------------------------
-- 30-DAY PROGRAM  (phases: Stabilization 1-7, Strengthening 8-14,
--                  Rebuilding 15-21, Foundation 22-30)
-- ---------------------------------------------------------------------------
insert into public.program_content (day_number, phase, title, body_text, audio_path) values
  (1,  'Stabilization', 'Just Today',              'You made it here. That counts. Today, the only job is to stay. One day at a time — and this is the one.', null),
  (2,  'Stabilization', 'You''re Not Alone',        'The quiet after day one can feel loud. You don''t have to carry it by yourself. Reach toward one person today.', null),
  (3,  'Stabilization', 'One Breath',               'When it gets big, make it small again. One breath. One minute. One choice you can be proud of.', null),
  (4,  'Stabilization', 'The Feeling Passes',       'Cravings rise like a wave and they come back down. You don''t have to act on the wave. You just have to ride it out.', null),
  (5,  'Stabilization', 'Rest Is Allowed',          'Recovery is tiring. Being gentle with yourself is not weakness — it''s part of the work. Rest when you can.', null),
  (6,  'Stabilization', 'Name It',                  'Whatever you''re feeling, put a word to it. Named things get smaller. Try it tonight in your inventory.', null),
  (7,  'Stabilization', 'One Week',                 'Seven days. Look how far a day at a time can carry you. Today, notice one thing that''s already different.', null),
  (8,  'Strengthening', 'Building Something',       'The first week held. Now we strengthen it. Small routines become the ground you stand on.', null),
  (9,  'Strengthening', 'Honesty',                  'You don''t have to be perfect. You have to be honest — with yourself first. That''s where change lives.', null),
  (10, 'Strengthening', 'Ask For Help',            'Needing people isn''t a flaw in the plan. It is the plan. Who can you lean on today?', null),
  (11, 'Strengthening', 'The Hard Hours',           'Everyone has a time of day that''s harder. Notice yours. Make a plan for it before it arrives.', null),
  (12, 'Strengthening', 'Progress, Not Perfect',    'A hard day is not a lost day. You''re still here, still counting. That is the whole point.', null),
  (13, 'Strengthening', 'Your Why',                 'On the good days, remember your reason. On the hard days, let it remember you.', null),
  (14, 'Strengthening', 'Two Weeks',               'Two weeks clean. The fog lifts a little more each day. Give yourself credit out loud today.', null),
  (15, 'Rebuilding',    'Rebuilding Trust',         'Trust comes back slowly — with yourself and with others. Every kept promise is a brick. Lay one today.', null),
  (16, 'Rebuilding',    'Repair, In Time',          'Some things need mending. Not today, not all at once. Today, just stay steady. The rest will come.', null),
  (17, 'Rebuilding',    'Routine Is Medicine',      'Sleep, food, movement, connection. Simple rhythms rebuild a life. Pick one to protect this week.', null),
  (18, 'Rebuilding',    'Handle The Trigger',       'A trigger is information, not a command. Notice it, name it, and reach for your plan instead.', null),
  (19, 'Rebuilding',    'Small Joys',               'Look for one small good thing today and let yourself feel it. Joy is part of recovery, too.', null),
  (20, 'Rebuilding',    'Forward',                  'You are not the same person who started this. Look back only to see how far — then keep facing forward.', null),
  (21, 'Rebuilding',    'Three Weeks',              'Three weeks. The path is real now, and you built it with your own feet. Keep walking.', null),
  (22, 'Foundation',    'A Foundation',             'This last stretch is about what holds after the 30 days. What''s worth keeping? Start naming it.', null),
  (23, 'Foundation',    'Your People',              'Recovery lasts in community. A meeting, a sponsor, a friend who gets it. Reach toward yours.', null),
  (24, 'Foundation',    'When You Slip In Your Mind','Thoughts of using don''t mean you''ve failed. They mean you''re human. Tell someone. Don''t sit alone with it.', null),
  (25, 'Foundation',    'Gratitude',                'Name three things today. Small ones count. Gratitude rewires the hard days.', null),
  (26, 'Foundation',    'Boundaries',               'Protecting your recovery sometimes means saying no. That''s not selfish. That''s survival, and it''s yours to claim.', null),
  (27, 'Foundation',    'The Long Game',            'This was never about 30 days. It''s about a life. The number is just how we learned to trust ourselves again.', null),
  (28, 'Foundation',    'You Did This',             'Not luck. Not anyone else. You showed up, every single day. Let that land.', null),
  (29, 'Foundation',    'What''s Next',             'Tomorrow the counter keeps going. Think about how you want to keep this alive past day 30.', null),
  (30, 'Foundation',    'Day 30',                   'Thirty days. A month of choosing yourself. This isn''t the finish line — it''s the proof that you can. Keep going, a day at a time.', null)
on conflict (day_number) do update
  set phase = excluded.phase, title = excluded.title,
      body_text = excluded.body_text, audio_path = excluded.audio_path;

-- ---------------------------------------------------------------------------
-- MILESTONES
-- ---------------------------------------------------------------------------
insert into public.milestone_content (day_number, title, body_text, audio_path) values
  (7,  'One Week Clean',    'Seven days. The hardest, and you stayed. Take a breath and let yourself feel proud — you earned this one.', null),
  (14, 'Two Weeks Clean',   'Fourteen days. Something is shifting. You''re not just getting through anymore — you''re building.', null),
  (21, 'Three Weeks Clean', 'Twenty-one days. The path is yours now. Look back at day one and see the distance you''ve walked.', null),
  (30, 'Thirty Days Clean', 'Thirty days. A full month of choosing yourself, a day at a time. This is real, and it''s yours. Keep going.', null)
on conflict (day_number) do update
  set title = excluded.title, body_text = excluded.body_text, audio_path = excluded.audio_path;

-- ---------------------------------------------------------------------------
-- EMERGENCY CONTENT  (spec §6 — 'immediate' text is mandated verbatim)
-- ---------------------------------------------------------------------------
insert into public.emergency_content (key, title, body_text, audio_path) values
  ('immediate', 'I''m Here',
   'Hey. I''m here. You reached out, and that took something. Don''t put the phone down. Take one breath with me — just one. Now, what''s happening?',
   null),
  ('path1', 'Thinking About Using',
   'Okay. You''re here, not there — that''s everything right now. Let''s ground first, then reach out to someone in your program. This feeling will pass, and you don''t have to face it alone.',
   null),
  ('path3', 'Just Need A Voice',
   'I''ve got you. You don''t need a reason. Just stay here with me a minute. Look at your days — every one of them is real. You''re still here, and that matters.',
   null),
  ('followup', 'Checking In',
   'Yesterday was hard. I''m glad you''re still here. How are you today?',
   null)
on conflict (key) do update
  set title = excluded.title, body_text = excluded.body_text, audio_path = excluded.audio_path;

-- ---------------------------------------------------------------------------
-- KAREN'S STORY  (~25 min, chaptered, opt-in; one sensitive chapter flagged)
-- ---------------------------------------------------------------------------
insert into public.story_content (chapter_order, title, audio_path, is_sensitive) values
  (1, 'Where It Started',      null, false),
  (2, 'The Years In Between',  null, false),
  (3, 'The Bottom',            null, true),
  (4, 'The Turn',              null, false),
  (5, 'Thirty-Four Years',     null, false)
on conflict (chapter_order) do update
  set title = excluded.title, audio_path = excluded.audio_path, is_sensitive = excluded.is_sensitive;

/*
  # Automata Simulator Database Schema

  1. New Tables
    - `automata`
      - `id` (uuid, primary key)
      - `user_id` (uuid, references auth.users)
      - `name` (text) - Name of the automaton
      - `type` (text) - Type: 'dfa', 'pda', or 'turing'
      - `definition` (jsonb) - Complete automaton configuration
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)
    
    - `simulations`
      - `id` (uuid, primary key)
      - `automata_id` (uuid, references automata)
      - `input_string` (text) - Input string to process
      - `result` (text) - 'accepted' or 'rejected'
      - `trace` (jsonb) - Complete execution trace
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on all tables
    - Add policies for authenticated users to manage their own data
*/

CREATE TABLE IF NOT EXISTS automata (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id),
  name text NOT NULL DEFAULT 'Nuevo Autómata',
  type text NOT NULL CHECK (type IN ('dfa', 'pda', 'turing')),
  definition jsonb NOT NULL DEFAULT '{}',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS simulations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  automata_id uuid REFERENCES automata(id) ON DELETE CASCADE,
  input_string text NOT NULL,
  result text CHECK (result IN ('accepted', 'rejected')),
  trace jsonb,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE automata ENABLE ROW LEVEL SECURITY;
ALTER TABLE simulations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own automata"
  ON automata FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own automata"
  ON automata FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own automata"
  ON automata FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own automata"
  ON automata FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can view simulations of their automata"
  ON simulations FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM automata
      WHERE automata.id = simulations.automata_id
      AND automata.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can insert simulations for their automata"
  ON simulations FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM automata
      WHERE automata.id = simulations.automata_id
      AND automata.user_id = auth.uid()
    )
  );

CREATE INDEX IF NOT EXISTS idx_automata_user_id ON automata(user_id);
CREATE INDEX IF NOT EXISTS idx_simulations_automata_id ON simulations(automata_id);
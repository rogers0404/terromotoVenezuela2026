-- Seed data for emergency locations in Venezuela (post-earthquake)
INSERT INTO emergency_locations (name, type, location, address, city, phone, capacity, current_occupancy) VALUES
('Estadio Antonio Millán Petite', 'refugio', ST_SetSRID(ST_MakePoint(-63.4580, 10.4550), 4326), 'Av. Universidad, Cumaná', 'Cumaná', '+58 293 431-0000', 800, 340),
('Hospital Universitario Antonio Patricio de Alcalá', 'hospital', ST_SetSRID(ST_MakePoint(-63.4642, 10.4589), 4326), 'Av. Cristóbal Colón, Cumaná', 'Cumaná', '+58 293 431-2345', 200, 187),
('Polideportivo de Cumaná', 'refugio', ST_SetSRID(ST_MakePoint(-63.4520, 10.4601), 4326), 'Calle Sucre, Cumaná', 'Cumaná', NULL, 500, 210),
('Centro Médico de Emergencias Sucre', 'punto_medico', ST_SetSRID(ST_MakePoint(-63.4710, 10.4533), 4326), 'Calle Bermúdez, Cumaná', 'Cumaná', '+58 293 432-0011', 50, 48),
('Centro de Distribución Cruz Roja Cumaná', 'distribucion_alimentos', ST_SetSRID(ST_MakePoint(-63.4600, 10.4570), 4326), 'Plaza Ayacucho, Cumaná', 'Cumaná', NULL, NULL, NULL),
('Liceo Andrés Eloy Blanco (Refugio)', 'refugio', ST_SetSRID(ST_MakePoint(-63.4490, 10.4620), 4326), 'Urb. Los Bordones, Cumaná', 'Cumaná', NULL, 300, 120),
('Hospital General Maturín', 'hospital', ST_SetSRID(ST_MakePoint(-63.1860, 9.7450), 4326), 'Av. Libertador, Maturín', 'Maturín', '+58 291 641-0000', 350, 180),
('Refugio Polideportivo Barcelona', 'refugio', ST_SetSRID(ST_MakePoint(-64.6890, 10.1340), 4326), 'Av. Fuerzas Armadas, Barcelona', 'Barcelona', NULL, 400, 95);

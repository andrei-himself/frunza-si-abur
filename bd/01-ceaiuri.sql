-- Tabelele site-ului: ceaiurile (produsele), seturile de ceaiuri și asocierea dintre ele.
-- Rulează automat la prima pornire a containerului (compose.yaml), în baza frunza_si_abur.
-- Se poate rula și manual, din psql sau pgAdmin, pe o bază goală.

-- Extensii folosite de căutarea pe server: unaccent (fără diacritice) și fuzzystrmatch (levenshtein).
CREATE EXTENSION IF NOT EXISTS unaccent;
CREATE EXTENSION IF NOT EXISTS fuzzystrmatch;

DROP TABLE IF EXISTS asociere_set, seturi, ceaiuri;
DROP TYPE IF EXISTS categorie_ceai, forma_ceai, tara_origine;

-- Categoria mare: familia ceaiului (cel mult 5 valori, fără spații, pentru clasele CSS).
CREATE TYPE categorie_ceai AS ENUM ('verde', 'alb', 'oolong', 'negru', 'infuzie');
-- Categoria mai puțin importantă: forma în care se vinde frunza.
CREATE TYPE forma_ceai AS ENUM ('frunze întregi', 'frunze rulate', 'muguri', 'frunze fragmentate', 'pulbere', 'plante uscate');
-- Caracteristica cu o singură valoare dintr-un set: țara de origine.
CREATE TYPE tara_origine AS ENUM ('Japonia', 'China', 'Taiwan', 'India', 'Sri Lanka', 'Africa de Sud', 'Egipt', 'România');

CREATE TABLE ceaiuri (
    id SERIAL PRIMARY KEY,
    nume VARCHAR(50) UNIQUE NOT NULL,
    descriere TEXT NOT NULL,
    imagine VARCHAR(300) NOT NULL,
    categorie categorie_ceai NOT NULL,
    forma forma_ceai NOT NULL,
    pret NUMERIC(6, 2) NOT NULL CHECK (pret > 0),
    gramaj INT NOT NULL CHECK (gramaj > 0),
    data_adaugare DATE NOT NULL DEFAULT CURRENT_DATE,
    origine tara_origine NOT NULL,
    arome VARCHAR(20)[] NOT NULL DEFAULT '{}',
    bio BOOLEAN NOT NULL DEFAULT FALSE,
    -- Detaliile de mai jos apar doar pe pagina proprie a ceaiului.
    regiune VARCHAR(60) NOT NULL,
    temperatura_apa SMALLINT NOT NULL CHECK (temperatura_apa BETWEEN 40 AND 100),
    timp_infuzare SMALLINT NOT NULL CHECK (timp_infuzare > 0),
    nr_infuzari SMALLINT NOT NULL CHECK (nr_infuzari >= 1)
);

-- Etichetele inputurilor de filtrare din pagina de produse se generează din aceste comentarii.
COMMENT ON COLUMN ceaiuri.nume IS 'Numele ceaiului';
COMMENT ON COLUMN ceaiuri.descriere IS 'Cuvinte din descriere';
COMMENT ON COLUMN ceaiuri.imagine IS 'Imaginea principală, relativă la resurse/imagini/produse; restul imaginilor ceaiului sunt în același folder';
COMMENT ON COLUMN ceaiuri.categorie IS 'Familia';
COMMENT ON COLUMN ceaiuri.forma IS 'Forma';
COMMENT ON COLUMN ceaiuri.pret IS 'Preț (lei)';
COMMENT ON COLUMN ceaiuri.gramaj IS 'Gramaj';
COMMENT ON COLUMN ceaiuri.data_adaugare IS 'În ofertă din';
COMMENT ON COLUMN ceaiuri.origine IS 'Țara de origine';
COMMENT ON COLUMN ceaiuri.arome IS 'Arome';
COMMENT ON COLUMN ceaiuri.bio IS 'Certificat ecologic';
COMMENT ON COLUMN ceaiuri.regiune IS 'Regiunea';
COMMENT ON COLUMN ceaiuri.temperatura_apa IS 'Temperatura apei';
COMMENT ON COLUMN ceaiuri.timp_infuzare IS 'Prima infuzare (secunde)';
COMMENT ON COLUMN ceaiuri.nr_infuzari IS 'Număr de infuzări';

INSERT INTO ceaiuri (nume, descriere, imagine, categorie, forma, pret, gramaj, data_adaugare, origine, arome, bio, regiune, temperatura_apa, timp_infuzare, nr_infuzari) VALUES
('Sencha', 'Ceaiul verde de zi cu zi al Japoniei, aburit imediat după cules. Frunze ca niște ace, gust proaspăt de iarbă și o notă ușor marină.',
    'sencha/1-frunze-uscate.jpg', 'verde', 'frunze întregi', 45, 100, '2025-03-12', 'Japonia', '{"vegetal","marin","dulce"}', TRUE, 'Shizuoka', 75, 60, 3),
('Gyokuro', 'Ceai verde umbrit trei săptămâni înainte de recoltare, ca frunza să adune mai mult umami. Se prepară cu apă călduță, în cantitate mică.',
    'gyokuro/1-frunze-uscate.jpg', 'verde', 'frunze întregi', 89, 50, '2025-06-02', 'Japonia', '{"marin","dulce","vegetal"}', FALSE, 'Yame, Fukuoka', 55, 120, 3),
('Matcha', 'Pulbere fină din frunze umbrite și măcinate în mori de piatră. Se bate cu telul de bambus până face spumă și se bea cu totul.',
    'matcha/1-frunze-uscate.jpg', 'verde', 'pulbere', 95, 30, '2026-11-20', 'Japonia', '{"vegetal","dulce","cremos"}', TRUE, 'Uji, Kyoto', 80, 30, 1),
('Longjing', 'Ceaiul Fântâna Dragonului, cu frunze presate plat în tigaie. Are un gust dulce, cu note de castane prăjite și de nucă.',
    'longjing/1-frunze-uscate.jpg', 'verde', 'frunze întregi', 64, 50, '2024-09-18', 'China', '{"nucă","vegetal","dulce"}', FALSE, 'Hangzhou, Zhejiang', 80, 120, 3),
('Gunpowder', 'Ceai verde rulat în perle mici, care se deschid în apă. Gust puternic, ușor afumat, potrivit și pentru ceaiul cu mentă.',
    'gunpowder/1-frunze-uscate.jpg', 'verde', 'frunze rulate', 28, 100, '2023-11-05', 'China', '{"afumat","vegetal"}', TRUE, 'Zhejiang', 80, 120, 2),
('Bai Hao Yinzhen', 'Ceaiul alb Ace de argint, făcut doar din muguri acoperiți cu puf alb. Infuzie palidă, dulce, cu note de miere și flori.',
    'bai-hao-yinzhen/1-frunze-uscate.jpg', 'alb', 'muguri', 98, 50, '2025-04-21', 'China', '{"floral","dulce","fructat"}', TRUE, 'Fuding, Fujian', 80, 180, 4),
('Bai Mu Dan', 'Ceaiul alb Bujor alb, din muguri și primele două frunze. Mai plin decât acele de argint, cu gust de fân dulce și fructe coapte.',
    'bai-mu-dan/1-frunze-uscate.jpg', 'alb', 'frunze întregi', 50, 50, '2024-05-30', 'China', '{"floral","fructat","dulce"}', FALSE, 'Zhenghe, Fujian', 85, 150, 3),
('Tieguanyin', 'Oolong rulat strâns, numit după zeița milei. Parfum floral de liliac și un gust cremos care se păstrează la multe infuzări.',
    'tieguanyin/1-frunze-uscate.jpg', 'oolong', 'frunze rulate', 54, 50, '2025-10-14', 'China', '{"floral","cremos","dulce"}', FALSE, 'Anxi, Fujian', 95, 60, 6),
('Da Hong Pao', 'Oolong de stâncă din munții Wuyi, oxidat puternic și prăjit pe cărbune. Gust adânc de fructe uscate și pâine prăjită.',
    'da-hong-pao/1-frunze-uscate.jpg', 'oolong', 'frunze întregi', 79.50, 50, '2024-12-03', 'China', '{"prăjit","fructat","afumat"}', FALSE, 'Munții Wuyi, Fujian', 95, 30, 6),
('Dong Ding', 'Oolong taiwanez rulat în perle, prăjit ușor. Echilibrat între flori și nucă, cu un final dulce de caramel.',
    'dong-ding/1-frunze-uscate.jpg', 'oolong', 'frunze rulate', 62, 50, '2026-12-01', 'Taiwan', '{"prăjit","nucă","floral"}', TRUE, 'Lugu, Nantou', 95, 45, 6),
('Milk Oolong', 'Oolong din soiul Jin Xuan, cultivat la altitudine. Textură cremoasă și o aromă naturală de lapte, fără niciun adaos.',
    'milk-oolong/1-frunze-uscate.jpg', 'oolong', 'frunze rulate', 50, 50, '2026-10-28', 'Taiwan', '{"cremos","floral","dulce"}', FALSE, 'Alishan, Chiayi', 90, 60, 5),
('Darjeeling', 'Ceai negru din prima recoltă de primăvară, de pe pantele Himalayei. Infuzie aurie, cu aroma de struguri muscați.',
    'darjeeling/1-frunze-uscate.jpg', 'negru', 'frunze întregi', 59.90, 50, '2025-07-09', 'India', '{"fructat","floral"}', TRUE, 'Darjeeling, Bengalul de Vest', 90, 180, 2),
('Assam', 'Ceai negru puternic, din câmpiile de pe Brahmaputra. Gust de malț, bun simplu sau cu lapte, la micul dejun.',
    'assam/1-frunze-uscate.jpg', 'negru', 'frunze fragmentate', 26, 100, '2023-08-17', 'India', '{"malț","dulce"}', FALSE, 'Assam', 100, 240, 1),
('Keemun', 'Ceai negru chinezesc cu frunze fine și răsucite. Note de fructe uscate, cacao și o adiere de fum.',
    'keemun/1-frunze-uscate.jpg', 'negru', 'frunze întregi', 44, 50, '2024-02-11', 'China', '{"fructat","malț","afumat"}', FALSE, 'Qimen, Anhui', 90, 180, 2),
('Lapsang Souchong', 'Ceai negru uscat deasupra focului de lemn de pin. Aroma de fum e puternică și amintește de un foc de tabără.',
    'lapsang-souchong/1-frunze-uscate.jpg', 'negru', 'frunze întregi', 39.50, 50, '2023-10-22', 'China', '{"afumat","prăjit","dulce"}', FALSE, 'Munții Wuyi, Fujian', 95, 180, 2),
('Earl Grey', 'Ceai negru din Ceylon, aromat cu ulei de bergamotă. Parfum citric și floral, clasicul ceaiului de după-amiază.',
    'earl-grey/1-frunze-uscate.jpg', 'negru', 'frunze fragmentate', 25, 100, '2024-06-15', 'Sri Lanka', '{"citric","floral","malț"}', TRUE, 'Nuwara Eliya', 95, 180, 1),
('Rooibos', 'Infuzie din tufa roșie a munților Cederberg, fără cofeină. Gust dulce, cu note de vanilie și nucă.',
    'rooibos/1-frunze-uscate.jpg', 'infuzie', 'plante uscate', 25, 100, '2025-01-27', 'Africa de Sud', '{"dulce","nucă"}', TRUE, 'Cederberg', 100, 300, 2),
('Mentă', 'Frunze de mentă piperată din culturi ecologice românești. Răcoritoare caldă sau rece, fără cofeină.',
    'menta/1-frunze-uscate.jpg', 'infuzie', 'plante uscate', 18, 50, '2026-12-10', 'România', '{"mentolat","vegetal"}', TRUE, 'Banat', 100, 300, 1),
('Mușețel', 'Flori întregi de mușețel, culese vara și uscate la umbră. Infuzie blândă, cu gust de miere, bună seara.',
    'musetel/1-frunze-uscate.jpg', 'infuzie', 'plante uscate', 16.50, 40, '2026-11-05', 'România', '{"floral","dulce"}', TRUE, 'Dobrogea', 95, 300, 1),
('Hibiscus', 'Caliciile uscate ale florii de hibiscus dau o infuzie roșu-rubin. Gust acrișor de fructe de pădure, bun și rece.',
    'hibiscus/1-frunze-uscate.jpg', 'infuzie', 'plante uscate', 25, 100, '2025-08-30', 'Egipt', '{"fructat","citric"}', FALSE, 'Aswan', 100, 360, 1);

-- Seturile de ceaiuri: un set are cel puțin două ceaiuri; un ceai poate fi în mai multe seturi.
CREATE TABLE seturi (
    id SERIAL PRIMARY KEY,
    nume_set VARCHAR(60) UNIQUE NOT NULL,
    descriere_set TEXT NOT NULL
);

CREATE TABLE asociere_set (
    id SERIAL PRIMARY KEY,
    id_set INT NOT NULL REFERENCES seturi (id) ON DELETE CASCADE,
    id_produs INT NOT NULL REFERENCES ceaiuri (id) ON DELETE CASCADE,
    UNIQUE (id_set, id_produs)
);

INSERT INTO seturi (nume_set, descriere_set) VALUES
('Descoperă Japonia', 'Trei ceaiuri verzi japoneze, de la sencha-ul de zi cu zi la matcha-ul ceremoniei.'),
('Albe și delicate', 'Cele două ceaiuri albe din Fujian, ca să compari mugurii cu frunzele tinere.'),
('Drumul oolong-ului', 'Patru oolong-uri, de la cele florale și verzi la cele prăjite pe cărbune.'),
('Clasicii negri', 'Ceaiurile negre ale micului dejun și ale după-amiezii.'),
('Seara fără cofeină', 'Infuzii pentru seară: florale, mentolate sau fructate.'),
('Fum și foc', 'Ceaiuri cu note afumate și prăjite, pentru zilele reci.');

-- Asocierea se face după nume, ca scriptul să nu depindă de id-urile generate.
INSERT INTO asociere_set (id_set, id_produs)
SELECT s.id, c.id
FROM (VALUES
    ('Descoperă Japonia', 'Sencha'), ('Descoperă Japonia', 'Gyokuro'), ('Descoperă Japonia', 'Matcha'),
    ('Albe și delicate', 'Bai Hao Yinzhen'), ('Albe și delicate', 'Bai Mu Dan'),
    ('Drumul oolong-ului', 'Tieguanyin'), ('Drumul oolong-ului', 'Da Hong Pao'), ('Drumul oolong-ului', 'Dong Ding'), ('Drumul oolong-ului', 'Milk Oolong'),
    ('Clasicii negri', 'Darjeeling'), ('Clasicii negri', 'Assam'), ('Clasicii negri', 'Earl Grey'),
    ('Seara fără cofeină', 'Rooibos'), ('Seara fără cofeină', 'Mentă'), ('Seara fără cofeină', 'Mușețel'), ('Seara fără cofeină', 'Hibiscus'),
    ('Fum și foc', 'Lapsang Souchong'), ('Fum și foc', 'Keemun'), ('Fum și foc', 'Da Hong Pao'), ('Fum și foc', 'Gunpowder')
) AS a (nume_set, nume_ceai)
JOIN seturi s ON s.nume_set = a.nume_set
JOIN ceaiuri c ON c.nume = a.nume_ceai;

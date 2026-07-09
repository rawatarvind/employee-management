--
-- PostgreSQL database dump
--

\restrict wC1ybv4nVtgZ9HM5ECb13oWarOlmsWtnGt43stNUwHQzhYpZL1qbspZKfDrLgBw

-- Dumped from database version 16.14 (Ubuntu 16.14-0ubuntu0.24.04.1)
-- Dumped by pg_dump version 16.14 (Ubuntu 16.14-0ubuntu0.24.04.1)

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Name: public; Type: SCHEMA; Schema: -; Owner: employee_user
--

-- *not* creating schema, since initdb creates it


ALTER SCHEMA public OWNER TO employee_user;

--
-- Name: SCHEMA public; Type: COMMENT; Schema: -; Owner: employee_user
--

COMMENT ON SCHEMA public IS '';


--
-- Name: enum_users_role; Type: TYPE; Schema: public; Owner: employee_user
--

CREATE TYPE public.enum_users_role AS ENUM (
    'admin',
    'manager',
    'employee'
);


ALTER TYPE public.enum_users_role OWNER TO employee_user;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: SequelizeMeta; Type: TABLE; Schema: public; Owner: employee_user
--

CREATE TABLE public."SequelizeMeta" (
    name character varying(255) NOT NULL
);


ALTER TABLE public."SequelizeMeta" OWNER TO employee_user;

--
-- Name: departments; Type: TABLE; Schema: public; Owner: employee_user
--

CREATE TABLE public.departments (
    id integer NOT NULL,
    name character varying(255) NOT NULL,
    "createdAt" timestamp with time zone DEFAULT now() NOT NULL,
    "updatedAt" timestamp with time zone DEFAULT now() NOT NULL,
    description character varying(255)
);


ALTER TABLE public.departments OWNER TO employee_user;

--
-- Name: departments_id_seq; Type: SEQUENCE; Schema: public; Owner: employee_user
--

CREATE SEQUENCE public.departments_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.departments_id_seq OWNER TO employee_user;

--
-- Name: departments_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: employee_user
--

ALTER SEQUENCE public.departments_id_seq OWNED BY public.departments.id;


--
-- Name: employees; Type: TABLE; Schema: public; Owner: employee_user
--

CREATE TABLE public.employees (
    id integer NOT NULL,
    name character varying(255) NOT NULL,
    email character varying(255) NOT NULL,
    phone character varying(255),
    salary double precision,
    "departmentId" integer NOT NULL,
    "createdAt" timestamp with time zone DEFAULT now() NOT NULL,
    "updatedAt" timestamp with time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.employees OWNER TO employee_user;

--
-- Name: employees_id_seq; Type: SEQUENCE; Schema: public; Owner: employee_user
--

CREATE SEQUENCE public.employees_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.employees_id_seq OWNER TO employee_user;

--
-- Name: employees_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: employee_user
--

ALTER SEQUENCE public.employees_id_seq OWNED BY public.employees.id;


--
-- Name: test_permission; Type: TABLE; Schema: public; Owner: employee_user
--

CREATE TABLE public.test_permission (
    id integer
);


ALTER TABLE public.test_permission OWNER TO employee_user;

--
-- Name: users; Type: TABLE; Schema: public; Owner: employee_user
--

CREATE TABLE public.users (
    id integer NOT NULL,
    name character varying(255) NOT NULL,
    email character varying(255) NOT NULL,
    password character varying(255) NOT NULL,
    "createdAt" timestamp with time zone DEFAULT now() NOT NULL,
    "updatedAt" timestamp with time zone DEFAULT now() NOT NULL,
    role public.enum_users_role DEFAULT 'employee'::public.enum_users_role NOT NULL
);


ALTER TABLE public.users OWNER TO employee_user;

--
-- Name: users_id_seq; Type: SEQUENCE; Schema: public; Owner: employee_user
--

CREATE SEQUENCE public.users_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.users_id_seq OWNER TO employee_user;

--
-- Name: users_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: employee_user
--

ALTER SEQUENCE public.users_id_seq OWNED BY public.users.id;


--
-- Name: departments id; Type: DEFAULT; Schema: public; Owner: employee_user
--

ALTER TABLE ONLY public.departments ALTER COLUMN id SET DEFAULT nextval('public.departments_id_seq'::regclass);


--
-- Name: employees id; Type: DEFAULT; Schema: public; Owner: employee_user
--

ALTER TABLE ONLY public.employees ALTER COLUMN id SET DEFAULT nextval('public.employees_id_seq'::regclass);


--
-- Name: users id; Type: DEFAULT; Schema: public; Owner: employee_user
--

ALTER TABLE ONLY public.users ALTER COLUMN id SET DEFAULT nextval('public.users_id_seq'::regclass);


--
-- Data for Name: SequelizeMeta; Type: TABLE DATA; Schema: public; Owner: employee_user
--

COPY public."SequelizeMeta" (name) FROM stdin;
create-departments.cjs
create-employees.cjs
init-users.cjs
add-role-to-users.cjs
add-description-to-departments.cjs
\.


--
-- Data for Name: departments; Type: TABLE DATA; Schema: public; Owner: employee_user
--

COPY public.departments (id, name, "createdAt", "updatedAt", description) FROM stdin;
1	IT	2026-07-03 12:01:51.494+05:30	2026-07-03 12:01:51.494+05:30	Information Technology
2	HR 	2026-07-06 18:16:06.356+05:30	2026-07-06 18:16:06.356+05:30	Human Resources
\.


--
-- Data for Name: employees; Type: TABLE DATA; Schema: public; Owner: employee_user
--

COPY public.employees (id, name, email, phone, salary, "departmentId", "createdAt", "updatedAt") FROM stdin;
2	Arvind	sarvind@vehant.com	9958981833	84594943	1	2026-07-03 14:08:32.286+05:30	2026-07-03 14:08:32.286+05:30
5	srikantha	srikantha@vehant.com	8976890989	489303	1	2026-07-06 11:59:52.212+05:30	2026-07-06 11:59:52.212+05:30
\.


--
-- Data for Name: test_permission; Type: TABLE DATA; Schema: public; Owner: employee_user
--

COPY public.test_permission (id) FROM stdin;
\.


--
-- Data for Name: users; Type: TABLE DATA; Schema: public; Owner: employee_user
--

COPY public.users (id, name, email, password, "createdAt", "updatedAt", role) FROM stdin;
1	Admin User	admin@company.com	$2b$10$MuWmPaRD64E/KAMppmcLk.zXysl87CZcM0Obryha9GjbcnAl0bxTG	2026-07-02 19:16:38.798+05:30	2026-07-02 19:16:38.798+05:30	admin
\.


--
-- Name: departments_id_seq; Type: SEQUENCE SET; Schema: public; Owner: employee_user
--

SELECT pg_catalog.setval('public.departments_id_seq', 2, true);


--
-- Name: employees_id_seq; Type: SEQUENCE SET; Schema: public; Owner: employee_user
--

SELECT pg_catalog.setval('public.employees_id_seq', 5, true);


--
-- Name: users_id_seq; Type: SEQUENCE SET; Schema: public; Owner: employee_user
--

SELECT pg_catalog.setval('public.users_id_seq', 1, true);


--
-- Name: SequelizeMeta SequelizeMeta_pkey; Type: CONSTRAINT; Schema: public; Owner: employee_user
--

ALTER TABLE ONLY public."SequelizeMeta"
    ADD CONSTRAINT "SequelizeMeta_pkey" PRIMARY KEY (name);


--
-- Name: departments departments_name_key; Type: CONSTRAINT; Schema: public; Owner: employee_user
--

ALTER TABLE ONLY public.departments
    ADD CONSTRAINT departments_name_key UNIQUE (name);


--
-- Name: departments departments_pkey; Type: CONSTRAINT; Schema: public; Owner: employee_user
--

ALTER TABLE ONLY public.departments
    ADD CONSTRAINT departments_pkey PRIMARY KEY (id);


--
-- Name: employees employees_email_key; Type: CONSTRAINT; Schema: public; Owner: employee_user
--

ALTER TABLE ONLY public.employees
    ADD CONSTRAINT employees_email_key UNIQUE (email);


--
-- Name: employees employees_pkey; Type: CONSTRAINT; Schema: public; Owner: employee_user
--

ALTER TABLE ONLY public.employees
    ADD CONSTRAINT employees_pkey PRIMARY KEY (id);


--
-- Name: users users_email_key; Type: CONSTRAINT; Schema: public; Owner: employee_user
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_email_key UNIQUE (email);


--
-- Name: users users_pkey; Type: CONSTRAINT; Schema: public; Owner: employee_user
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_pkey PRIMARY KEY (id);


--
-- Name: employees employees_departmentId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: employee_user
--

ALTER TABLE ONLY public.employees
    ADD CONSTRAINT "employees_departmentId_fkey" FOREIGN KEY ("departmentId") REFERENCES public.departments(id) ON DELETE CASCADE;


--
-- Name: SCHEMA public; Type: ACL; Schema: -; Owner: employee_user
--

REVOKE USAGE ON SCHEMA public FROM PUBLIC;
GRANT ALL ON SCHEMA public TO PUBLIC;


--
-- PostgreSQL database dump complete
--

\unrestrict wC1ybv4nVtgZ9HM5ECb13oWarOlmsWtnGt43stNUwHQzhYpZL1qbspZKfDrLgBw


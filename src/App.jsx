import { useState, useEffect, useRef } from 'react';

// ─────────────────────────────────────────────
// DATA
// ─────────────────────────────────────────────
const MENU = {
  Starters: [
    { name: 'Caviar Blini', desc: 'Ossetra caviar, crème fraîche, micro chives on buckwheat blini', price: '$58', img: '/dish_scallop.png' },
    { name: 'Foie Gras Torchon', desc: 'Sauternes jelly, brioche toast, compressed fig', price: '$46', img: '/dish_foie_gras.png' },
    { name: 'Tuna Tartare', desc: 'Bluefin tuna, avocado mousse, ponzu pearls, sesame tuile', price: '$38', img: '/dish_scallop.png' },
    { name: 'Burrata Royale', desc: 'Heirloom tomato, basil oil, aged balsamic, fleur de sel', price: '$28', img: '/dish_foie_gras.png' },
  ],
  Mains: [
    { name: 'Wagyu Beef Tenderloin', desc: 'A5 Japanese wagyu, truffle jus, roasted bone marrow, pomme purée', price: '$145', img: '/dish_wagyu.png' },
    { name: 'Dover Sole Meunière', desc: 'Whole Dover sole, brown butter, capers, lemon, parsley', price: '$88', img: '/dish_sole.png' },
    { name: 'Roasted Duckling', desc: 'Cherry gastrique, confit leg croquette, red cabbage purée', price: '$72', img: '/dish_wagyu.png' },
    { name: 'Lobster Thermidor', desc: 'Whole Nova Scotia lobster, cognac cream, Gruyère gratin', price: '$112', img: '/dish_sole.png' },
  ],
  Desserts: [
    { name: 'Valrhona Chocolate Soufflé', desc: 'Bitter chocolate, Tahitian vanilla ice cream', price: '$22', img: '/dish_chocolate.png' },
    { name: 'Tarte Tatin', desc: 'Caramelised apple, puff pastry, crème Normande', price: '$18', img: '/dish_creme_brulee.png' },
    { name: 'Île Flottante', desc: 'Soft meringue island, crème anglaise, praline, gold leaf', price: '$20', img: '/dish_chocolate.png' },
    { name: 'Cheese Trolley', desc: 'Selection of French & British cheeses, honeycomb, fruit bread', price: '$34', img: '/dish_creme_brulee.png' },
  ],
  Drinks: [
    { name: 'Noir Negroni', desc: 'Black fig Campari, Tanqueray 10, Carpano Antica vermouth', price: '$24', img: '/drink1.jpg' },
    { name: 'Gold Rush', desc: 'Honey-washed bourbon, meadowsweet syrup, lemon, smoked sea salt', price: '$22', img: '/drink2.jpg' },
    { name: 'Château Pétrus 2015', desc: 'Pommerol, Bordeaux — 750ml bottle', price: '$980', img: '/drink3.jpg' },
    { name: 'Rare Tea Selection', desc: 'Curated rare teas: Silver Needle, Gyokuro, Da Hong Pao', price: '$16', img: '/drink4.jpg' },
  ],
};

const NAV_LINKS = ['About', 'Menu', 'Chef', 'Gallery', 'Reserve'];

// ─────────────────────────────────────────────
// GLOBAL STYLES  (injected as a <style> tag)
// ─────────────────────────────────────────────
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400;1,600&family=Jost:wght@300;400;500&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --black:   #0a0a0a;
      --charcoal:#1a1a1a;
      --gold:    #c9a84c;
      --gold-lt: #e2c67a;
      --cream:   #f5f0e8;
      --muted:   #888;
      --font-display: 'Cormorant Garamond', Georgia, serif;
      --font-body:    'Jost', sans-serif;
    }

    html { scroll-behavior: smooth; }

    body {
      background: var(--black);
      color: var(--cream);
      font-family: var(--font-body);
      font-weight: 300;
      overflow-x: hidden;
    }

    /* ── Grain overlay ── */
    body::before {
      content: '';
      position: fixed;
      inset: 0;
      background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E");
      pointer-events: none;
      z-index: 9999;
      opacity: 0.45;
    }

    /* ── Keyframes ── */
    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(40px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    @keyframes fadeIn {
      from { opacity: 0; }
      to   { opacity: 1; }
    }
    @keyframes expandWidth {
      from { width: 0; }
      to   { width: 80px; }
    }
    @keyframes shimmer {
      0%   { background-position: -200% center; }
      100% { background-position:  200% center; }
    }
    @keyframes pulse {
      0%, 100% { opacity: 1; }
      50%       { opacity: 0.6; }
    }
    @keyframes scaleIn {
      from { opacity: 0; transform: scale(0.94); }
      to   { opacity: 1; transform: scale(1); }
    }
    @keyframes slideRight {
      from { transform: scaleX(0); }
      to   { transform: scaleX(1); }
    }

    /* ── Scrollbar ── */
    ::-webkit-scrollbar { width: 4px; }
    ::-webkit-scrollbar-track { background: var(--black); }
    ::-webkit-scrollbar-thumb { background: var(--gold); border-radius: 2px; }

    /* ── Selection ── */
    ::selection { background: var(--gold); color: var(--black); }

    /* ── Utility ── */
    .fade-up    { animation: fadeUp 0.9s cubic-bezier(0.23,1,0.32,1) both; }
    .fade-in    { animation: fadeIn 1.2s ease both; }
    .scale-in   { animation: scaleIn 0.8s cubic-bezier(0.23,1,0.32,1) both; }

    /* ── Navbar ── */
    .navbar {
      position: fixed; top: 0; left: 0; right: 0; z-index: 100;
      display: flex; align-items: center; justify-content: space-between;
      padding: 1.5rem 4rem;
      transition: background 0.5s ease, box-shadow 0.5s ease, padding 0.4s ease;
    }
    .navbar.scrolled {
      background: rgba(10,10,10,0.97);
      box-shadow: 0 1px 0 rgba(201,168,76,0.15);
      padding: 1rem 4rem;
    }
    .navbar-logo {
      display: flex;
      align-items: center;
      gap: 1rem;
      font-family: var(--font-display);
      font-size: 1.6rem;
      font-weight: 600;
      letter-spacing: 0.15em;
      color: var(--gold);
      text-decoration: none;
      cursor: pointer;
    }
    .navbar-logo img {
      height: 32px;
      width: auto;
    }
    .navbar-links { display: flex; gap: 2.5rem; list-style: none; }
    .navbar-link {
      font-size: 0.72rem;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: var(--cream);
      cursor: pointer;
      position: relative;
      transition: color 0.3s;
      text-decoration: none;
    }
    .navbar-link::after {
      content: '';
      position: absolute; bottom: -4px; left: 0;
      width: 0; height: 1px;
      background: var(--gold);
      transition: width 0.35s cubic-bezier(0.23,1,0.32,1);
    }
    .navbar-link:hover { color: var(--gold); }
    .navbar-link:hover::after { width: 100%; }

    /* ── Hero ── */
    .hero {
      position: relative;
      height: 100vh; min-height: 640px;
      display: flex; align-items: center; justify-content: center;
      text-align: center;
      overflow: hidden;
    }
    .hero-bg {
      position: absolute; inset: 0;
      background:
        linear-gradient(165deg, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.85) 100%),
        radial-gradient(ellipse at 60% 40%, #2a1a09 0%, #0a0a0a 70%);
    }
    .hero-bg-accent {
      position: absolute; inset: 0;
      background: radial-gradient(ellipse at 30% 70%, rgba(201,168,76,0.06) 0%, transparent 60%);
    }
    .hero-content { position: relative; z-index: 1; max-width: 860px; padding: 0 2rem; }
    .hero-eyebrow {
      font-size: 0.68rem; letter-spacing: 0.4em; text-transform: uppercase;
      color: var(--gold); margin-bottom: 1.5rem;
      animation: fadeUp 0.8s 0.2s ease both;
    }
    .hero-title {
      font-family: var(--font-display);
      font-size: clamp(2.8rem, 7vw, 6rem);
      font-weight: 300; line-height: 1.1; letter-spacing: -0.01em;
      color: var(--cream); margin-bottom: 0.5rem;
      animation: fadeUp 0.9s 0.4s ease both;
    }
    .hero-underline-wrap { display: flex; justify-content: center; margin-bottom: 2rem; }
    .hero-underline {
      height: 1px; background: var(--gold);
      animation: expandWidth 1.2s 1.2s cubic-bezier(0.23,1,0.32,1) both;
    }
    .hero-subtitle {
      font-size: 0.9rem; letter-spacing: 0.1em; color: rgba(245,240,232,0.6);
      margin-bottom: 3rem; line-height: 1.8;
      animation: fadeUp 0.9s 0.7s ease both;
    }
    .hero-actions {
      display: flex; gap: 1.2rem; justify-content: center; flex-wrap: wrap;
      animation: fadeUp 0.9s 1s ease both;
    }
    .btn-primary {
      padding: 0.9rem 2.4rem;
      background: var(--gold); color: var(--black);
      font-family: var(--font-body); font-size: 0.72rem; font-weight: 500;
      letter-spacing: 0.2em; text-transform: uppercase; cursor: pointer;
      border: none; outline: none;
      transition: background 0.3s, transform 0.2s, box-shadow 0.3s;
      position: relative; overflow: hidden;
    }
    .btn-primary::before {
      content: '';
      position: absolute; top: 0; left: -100%; width: 100%; height: 100%;
      background: linear-gradient(90deg, transparent, rgba(255,255,255,0.18), transparent);
      transition: left 0.5s;
    }
    .btn-primary:hover { background: var(--gold-lt); transform: translateY(-2px); box-shadow: 0 8px 28px rgba(201,168,76,0.3); }
    .btn-primary:hover::before { left: 100%; }
    .btn-ghost {
      padding: 0.9rem 2.4rem;
      background: transparent; color: var(--cream);
      font-family: var(--font-body); font-size: 0.72rem; font-weight: 500;
      letter-spacing: 0.2em; text-transform: uppercase; cursor: pointer;
      border: 1px solid rgba(245,240,232,0.3); outline: none;
      transition: border-color 0.3s, color 0.3s, transform 0.2s;
    }
    .btn-ghost:hover { border-color: var(--gold); color: var(--gold); transform: translateY(-2px); }

    /* ── Section base ── */
    .section { padding: 7rem 4rem; }
    .section-label {
      font-size: 0.62rem; letter-spacing: 0.45em; text-transform: uppercase;
      color: var(--gold); margin-bottom: 1rem;
    }
    .section-title {
      font-family: var(--font-display);
      font-size: clamp(2rem, 4vw, 3.2rem);
      font-weight: 300; line-height: 1.15;
      color: var(--cream); margin-bottom: 1.5rem;
    }
    .divider {
      width: 48px; height: 1px; background: var(--gold); margin-bottom: 2rem;
    }

    /* ── About ── */
    .about-grid {
      display: grid; grid-template-columns: 1fr 1fr; gap: 5rem;
      align-items: center; max-width: 1200px; margin: 0 auto;
    }
    .about-text p {
      font-size: 1rem; line-height: 1.9; color: rgba(245,240,232,0.75);
      margin-bottom: 1.5rem;
    }
    .about-image {
      position: relative; aspect-ratio: 3/4; overflow: hidden;
    }
    .about-image-inner {
      width: 100%; height: 100%;
      background: linear-gradient(135deg, #1a1305 0%, #2c2008 40%, #0f0d06 100%);
      display: flex; align-items: center; justify-content: center;
    }
    .about-image-label {
      font-family: var(--font-display); font-size: 0.9rem; font-style: italic;
      color: rgba(201,168,76,0.5); letter-spacing: 0.15em;
    }
    .about-image::before {
      content: '';
      position: absolute; top: 16px; left: 16px; right: -16px; bottom: -16px;
      border: 1px solid rgba(201,168,76,0.2); z-index: -1;
    }

    /* ── Menu ── */
    .menu-section { background: var(--charcoal); }
    .menu-inner { max-width: 1100px; margin: 0 auto; }
    .tabs {
      display: flex; gap: 0; border-bottom: 1px solid rgba(201,168,76,0.15);
      margin-bottom: 3rem; align-items: flex-end;
    }
    .tab {
      padding: 0.75rem 1.8rem;
      font-size: 0.7rem; letter-spacing: 0.2em; text-transform: uppercase;
      color: rgba(245,240,232,0.45); cursor: pointer;
      border: none; background: transparent;
      font-family: var(--font-body); font-weight: 400;
      position: relative; transition: color 0.3s;
    }
    .tab::after {
      content: '';
      position: absolute; bottom: -1px; left: 0; right: 0; height: 1px;
      background: var(--gold);
      transform: scaleX(0); transform-origin: left;
      transition: transform 0.35s cubic-bezier(0.23,1,0.32,1);
    }
    .tab:hover { color: var(--cream); }
    .tab.active { color: var(--gold); }
    .tab.active::after { transform: scaleX(1); }

    .menu-cards {
      display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 1.5rem;
    }
    .menu-card {
      border: 1px solid rgba(201,168,76,0.1);
      background: rgba(10,10,10,0.6);
      transition: border-color 0.35s, transform 0.3s, box-shadow 0.35s;
      cursor: default; overflow: hidden;
      animation: scaleIn 0.5s ease both;
    }
    .menu-card:hover {
      border-color: rgba(201,168,76,0.5);
      transform: translateY(-6px);
      box-shadow: 0 20px 50px rgba(0,0,0,0.6), 0 0 0 1px rgba(201,168,76,0.12);
    }
    .menu-card-img-wrap {
      position: relative; width: 100%; height: 200px; overflow: hidden;
    }
    .menu-card-img {
      width: 100%; height: 100%; object-fit: cover;
      transition: transform 0.6s cubic-bezier(0.23,1,0.32,1);
      display: block;
    }
    .menu-card:hover .menu-card-img { transform: scale(1.06); }
    .menu-card-img-overlay {
      position: absolute; inset: 0;
      background: linear-gradient(to top, rgba(10,10,10,0.7) 0%, transparent 60%);
    }
    .menu-card-body { padding: 1.5rem; }
    .menu-card-header {
      display: flex; justify-content: space-between; align-items: flex-start;
      margin-bottom: 0.6rem;
    }
    .menu-card-name {
      font-family: var(--font-display); font-size: 1.2rem;
      font-weight: 500; color: var(--cream); line-height: 1.2; flex: 1;
    }
    .menu-card-price {
      font-size: 0.85rem; color: var(--gold); letter-spacing: 0.05em;
      white-space: nowrap; margin-left: 1rem; padding-top: 0.1rem;
    }
    .menu-card-desc {
      font-size: 0.82rem; line-height: 1.75; color: rgba(245,240,232,0.55);
    }
    .menu-card-line {
      width: 0; height: 1px; background: var(--gold); margin-top: 1.2rem;
      transition: width 0.4s cubic-bezier(0.23,1,0.32,1);
    }
    .menu-card:hover .menu-card-line { width: 100%; }

    /* ── Chef ── */
    .chef-section {
      background: var(--black);
      border-top: 1px solid rgba(201,168,76,0.1);
      border-bottom: 1px solid rgba(201,168,76,0.1);
      padding: 6rem 4rem;
      text-align: center; position: relative; overflow: hidden;
    }
    .chef-portrait-wrap {
      width: 180px; height: 220px;
      margin: 0 auto 2.5rem;
      position: relative; overflow: hidden;
      border: 1px solid rgba(201,168,76,0.25);
    }
    .chef-portrait {
      width: 100%; height: 100%; object-fit: cover; display: block;
      filter: sepia(20%) contrast(1.05);
      transition: transform 0.6s cubic-bezier(0.23,1,0.32,1);
    }
    .chef-portrait-wrap:hover .chef-portrait { transform: scale(1.04); }
    .chef-portrait-overlay {
      position: absolute; inset: 0;
      background: linear-gradient(to top, rgba(10,10,10,0.4) 0%, transparent 60%);
    }
    .chef-bg-text {
      position: absolute; top: 50%; left: 50%; transform: translate(-50%,-50%);
      font-family: var(--font-display); font-size: clamp(8rem, 18vw, 18rem);
      font-weight: 600; color: rgba(201,168,76,0.03);
      white-space: nowrap; pointer-events: none; user-select: none;
      letter-spacing: -0.05em; line-height: 1;
    }
    .chef-quote {
      font-family: var(--font-display);
      font-size: clamp(1.6rem, 3.5vw, 3rem);
      font-style: italic; font-weight: 300;
      color: var(--cream); line-height: 1.45;
      max-width: 820px; margin: 0 auto 2.5rem;
      position: relative; z-index: 1;
    }
    .chef-quote::before { content: '\u201C'; color: var(--gold); }
    .chef-quote::after  { content: '\u201D'; color: var(--gold); }
    .chef-name {
      font-family: var(--font-display); font-size: 1.15rem;
      color: var(--gold); letter-spacing: 0.12em;
      font-weight: 500; margin-bottom: 0.3rem;
      position: relative; z-index: 1;
    }
    .chef-title {
      font-size: 0.68rem; letter-spacing: 0.3em; text-transform: uppercase;
      color: rgba(245,240,232,0.4);
      position: relative; z-index: 1;
    }
    .chef-ornament {
      width: 60px; height: 1px; background: var(--gold);
      margin: 2rem auto; opacity: 0.5;
      position: relative; z-index: 1;
    }

    /* ── Gallery ── */
    .gallery-section { padding: 7rem 4rem; }
    .gallery-inner { max-width: 1200px; margin: 0 auto; }
    .gallery-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      grid-template-rows: auto;
      gap: 1rem;
    }
    .gallery-item {
      overflow: hidden; position: relative; cursor: pointer;
    }
    .gallery-item:nth-child(1) { grid-row: span 2; }
    .gallery-item:nth-child(5) { grid-column: span 2; }
    .gallery-box {
      width: 100%; height: 100%; min-height: 220px;
      transition: transform 0.6s cubic-bezier(0.23,1,0.32,1);
      display: flex; align-items: flex-end; padding: 1.5rem;
    }
    .gallery-item:hover .gallery-box { transform: scale(1.04); }
    .gallery-label {
      font-family: var(--font-display); font-style: italic;
      font-size: 0.9rem; color: rgba(245,240,232,0.6);
      opacity: 0; transition: opacity 0.4s;
    }
    .gallery-item:hover .gallery-label { opacity: 1; }

    /* ── Reservations ── */
    .reserve-section { background: var(--charcoal); }
    .reserve-inner {
      max-width: 720px; margin: 0 auto;
    }
    .reserve-form { margin-top: 2.5rem; }
    .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1.2rem; margin-bottom: 1.2rem; }
    .form-group { display: flex; flex-direction: column; gap: 0.5rem; }
    .form-group.full { grid-column: 1 / -1; }
    .form-label {
      font-size: 0.62rem; letter-spacing: 0.25em; text-transform: uppercase;
      color: rgba(245,240,232,0.5);
    }
    .form-input {
      background: transparent;
      border: none; border-bottom: 1px solid rgba(201,168,76,0.3);
      padding: 0.75rem 0;
      color: var(--cream); font-family: var(--font-body); font-size: 0.9rem;
      outline: none; width: 100%;
      transition: border-color 0.3s;
    }
    .form-input::placeholder { color: rgba(245,240,232,0.25); }
    .form-input:focus { border-color: var(--gold); }
    .form-textarea {
      background: transparent;
      border: 1px solid rgba(201,168,76,0.2);
      padding: 1rem;
      color: var(--cream); font-family: var(--font-body); font-size: 0.9rem;
      outline: none; width: 100%; resize: vertical; min-height: 120px;
      transition: border-color 0.3s;
    }
    .form-textarea::placeholder { color: rgba(245,240,232,0.25); }
    .form-textarea:focus { border-color: var(--gold); }
    .form-submit {
      margin-top: 2rem; width: 100%;
      padding: 1.1rem; background: var(--gold); color: var(--black);
      font-family: var(--font-body); font-size: 0.72rem; font-weight: 500;
      letter-spacing: 0.25em; text-transform: uppercase; cursor: pointer;
      border: none; outline: none;
      transition: background 0.3s, transform 0.2s, box-shadow 0.3s;
    }
    .form-submit:hover { background: var(--gold-lt); transform: translateY(-2px); box-shadow: 0 8px 28px rgba(201,168,76,0.25); }

    /* ── Footer ── */
    .footer {
      background: var(--black);
      border-top: 1px solid rgba(201,168,76,0.1);
      padding: 4rem 4rem 2.5rem;
    }
    .footer-top {
      display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 3rem;
      margin-bottom: 3rem;
    }
    .footer-logo {
      font-family: var(--font-display); font-size: 1.8rem; font-weight: 600;
      color: var(--gold); letter-spacing: 0.15em; margin-bottom: 1rem;
    }
    .footer-tagline {
      font-size: 0.75rem; line-height: 1.75; color: rgba(245,240,232,0.4);
      letter-spacing: 0.05em;
    }
    .footer-heading {
      font-size: 0.62rem; letter-spacing: 0.3em; text-transform: uppercase;
      color: var(--gold); margin-bottom: 1.2rem;
    }
    .footer-text {
      font-size: 0.82rem; line-height: 1.9; color: rgba(245,240,232,0.5);
    }
    .footer-socials { display: flex; gap: 1rem; margin-top: 1.5rem; }
    .social-icon {
      width: 36px; height: 36px;
      display: flex; align-items: center; justify-content: center;
      border: 1px solid rgba(201,168,76,0.25);
      color: rgba(245,240,232,0.5); font-size: 0.85rem; cursor: pointer;
      transition: border-color 0.3s, color 0.3s, background 0.3s;
      text-decoration: none;
    }
    .social-icon:hover {
      border-color: var(--gold); color: var(--gold);
      background: rgba(201,168,76,0.07);
    }
    .footer-bottom {
      border-top: 1px solid rgba(201,168,76,0.06);
      padding-top: 2rem; display: flex; justify-content: space-between; align-items: center;
    }
    .footer-copy {
      font-size: 0.68rem; letter-spacing: 0.15em;
      color: rgba(245,240,232,0.25);
    }
    .footer-legal {
      display: flex; gap: 2rem;
    }
    .footer-legal a {
      font-size: 0.68rem; letter-spacing: 0.12em;
      color: rgba(245,240,232,0.25); text-decoration: none;
      transition: color 0.3s; cursor: pointer;
    }
    .footer-legal a:hover { color: var(--gold); }

    /* ── Scroll reveal ── */
    .reveal { opacity: 0; transform: translateY(30px); transition: opacity 0.8s ease, transform 0.8s cubic-bezier(0.23,1,0.32,1); }
    .reveal.visible { opacity: 1; transform: translateY(0); }

    /* ── Hamburger / mobile ── */
    .hamburger {
      display: none; flex-direction: column; gap: 6px; cursor: pointer;
      background: none; border: none; padding: 4px;
    }
    .hamburger span {
      display: block; width: 24px; height: 1px;
      background: var(--cream); transition: all 0.3s;
    }

    /* ── Mobile drawer ── */
    .mobile-menu {
      position: fixed; inset: 0; z-index: 99;
      background: rgba(10,10,10,0.98);
      display: flex; flex-direction: column; align-items: center; justify-content: center;
      gap: 2.5rem; transform: translateX(100%);
      transition: transform 0.45s cubic-bezier(0.23,1,0.32,1);
    }
    .mobile-menu.open { transform: translateX(0); }
    .mobile-link {
      font-family: var(--font-display); font-size: 2.2rem;
      font-weight: 300; color: var(--cream); cursor: pointer;
      letter-spacing: 0.05em; transition: color 0.3s;
    }
    .mobile-link:hover { color: var(--gold); }
    .mobile-close {
      position: absolute; top: 2rem; right: 2.5rem;
      background: none; border: none; color: var(--cream);
      font-size: 1.8rem; cursor: pointer;
    }

    /* ── Responsive ── */
    @media (max-width: 900px) {
      .navbar { padding: 1.2rem 2rem; }
      .navbar.scrolled { padding: 0.8rem 2rem; }
      .navbar-links { display: none; }
      .hamburger { display: flex; }
      .section { padding: 5rem 2rem; }
      .about-grid { grid-template-columns: 1fr; gap: 3rem; }
      .about-image { aspect-ratio: 4/3; }
      .about-image::before { display: none; }
      .gallery-grid { grid-template-columns: repeat(2, 1fr); }
      .gallery-item:nth-child(1) { grid-row: auto; }
      .gallery-item:nth-child(5) { grid-column: auto; }
      .form-row { grid-template-columns: 1fr; }
      .footer-top { grid-template-columns: 1fr; gap: 2rem; }
      .footer-bottom { flex-direction: column; gap: 1rem; text-align: center; }
      .footer-legal { justify-content: center; }
      .chef-section { padding: 6rem 2rem; }
    }
    @media (max-width: 560px) {
      .gallery-grid { grid-template-columns: 1fr; }
      .gallery-item:nth-child(5) { grid-column: auto; }
      .hero-title { font-size: 2.4rem; }
      .tabs { overflow-x: auto; }
      .footer { padding: 3rem 1.5rem 2rem; }
    }
  `}</style>
);

// ── Gallery colours ──────────────────────────
const GALLERY_ITEMS = [
  { img: '/dish_wagyu.png',       label: 'Wagyu Tenderloin' },
  { img: '/dish_scallop.png',     label: 'Seared Scallop' },
  { img: '/dish_foie_gras.png',   label: 'The Kitchen' },
  { img: '/dish_sole.png',        label: 'Dover Sole' },
  { img: '/dish_chocolate.png',   label: 'Dessert Atelier' },
  { img: '/dish_creme_brulee.png',label: 'Crème Brûlée' },
];

// ─────────────────────────────────────────────
// COMPONENTS
// ─────────────────────────────────────────────

function Navbar({ onNavClick }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLink = (id) => {
    setMenuOpen(false);
    onNavClick(id);
  };

  return (
    <>
      <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
        <span className="navbar-logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <img src="/logo.svg" alt="Noir & Gold Logo" />
          NOIR & GOLD
        </span>
        <ul className="navbar-links">
          {NAV_LINKS.map(l => (
            <li key={l}>
              <span className="navbar-link" onClick={() => handleLink(l.toLowerCase())}>
                {l}
              </span>
            </li>
          ))}
        </ul>
        <button className="hamburger" aria-label="Open menu" onClick={() => setMenuOpen(true)}>
          <span /><span /><span />
        </button>
      </nav>

      {/* Mobile drawer */}
      <div className={`mobile-menu${menuOpen ? ' open' : ''}`}>
        <button className="mobile-close" onClick={() => setMenuOpen(false)}>✕</button>
        {NAV_LINKS.map(l => (
          <span key={l} className="mobile-link" onClick={() => handleLink(l.toLowerCase())}>{l}</span>
        ))}
      </div>
    </>
  );
}

function Hero({ refs }) {
  return (
    <section className="hero" id="hero">
      <div className="hero-bg" />
      <div className="hero-bg-accent" />
      <div className="hero-content">
        <p className="hero-eyebrow">Est. 2018 · London, Mayfair</p>
        <h1 className="hero-title">
          Where Every Dish<br />Tells a Story
        </h1>
        <div className="hero-underline-wrap">
          <div className="hero-underline" />
        </div>
        <p className="hero-subtitle">
          A culinary atelier where craft meets ceremony.<br />
          Premium ingredients. Intentional flavour. Unforgettable evenings.
        </p>
        <div className="hero-actions">
          <button className="btn-primary" onClick={() => refs.reserve.current?.scrollIntoView({ behavior: 'smooth' })}>
            Reserve a Table
          </button>
          <button className="btn-ghost" onClick={() => refs.menu.current?.scrollIntoView({ behavior: 'smooth' })}>
            Explore Menu
          </button>
        </div>
      </div>
    </section>
  );
}

function About() {
  const ref = useRef(null);
  useReveal(ref);
  return (
    <section className="section" id="about" ref={ref}>
      <div className="about-grid">
        <div className="about-text reveal">
          <p className="section-label">Our Story</p>
          <h2 className="section-title">A Philosophy<br />of Purposeful Cuisine</h2>
          <div className="divider" />
          <p>
            Noir & Gold was born from a singular belief: that a truly great meal is not merely sustenance but a
            composition — one that demands the same rigour as a great symphony or painting. Every plate is a
            considered statement.
          </p>
          <p>
            Executive Chef <em>Julien Marceau</em>, trained at Alain Ducasse and recipient of three Michelin stars,
            leads our kitchen with restless precision. His menus shift with the seasons, guided by relationships
            cultivated over decades with farmers, foragers and fishermen across Europe.
          </p>
          <p>
            We believe in the sanctity of the table. Come without hurry. Leave transformed.
          </p>
        </div>
        <div className="about-image reveal" style={{ animationDelay: '0.2s' }}>
          <div className="about-image-inner" style={{ padding: 0, overflow: 'hidden' }}>
            <img
              src="/dish_scallop.png"
              alt="Fine Dining at Noir & Gold"
              style={{
                width: '100%', height: '100%',
                objectFit: 'cover',
                filter: 'sepia(15%) contrast(1.05) brightness(0.85)',
                transition: 'transform 0.6s cubic-bezier(0.23,1,0.32,1)',
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function MenuSection({ sectionRef }) {
  const [activeTab, setActiveTab] = useState('Starters');
  const tabs = Object.keys(MENU);

  const ref = useRef(null);
  useReveal(ref);

  return (
    <section className="section menu-section" id="menu" ref={sectionRef}>
      <div className="menu-inner" ref={ref}>
        <div className="reveal">
          <p className="section-label">Culinary Offerings</p>
          <h2 className="section-title">The Menu</h2>
          <div className="divider" />
        </div>
        <div className="tabs reveal">
          {tabs.map(t => (
            <button
              key={t}
              className={`tab${activeTab === t ? ' active' : ''}`}
              onClick={() => setActiveTab(t)}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="menu-cards" key={activeTab}>
          {MENU[activeTab].map((item, i) => (
            <div
              className="menu-card"
              key={item.name}
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              <div className="menu-card-img-wrap">
                <img src={item.img} alt={item.name} className="menu-card-img" />
                <div className="menu-card-img-overlay" />
              </div>
              <div className="menu-card-body">
                <div className="menu-card-header">
                  <div className="menu-card-name">{item.name}</div>
                  <div className="menu-card-price">{item.price}</div>
                </div>
                <div className="menu-card-desc">{item.desc}</div>
                <div className="menu-card-line" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ChefSection() {
  const ref = useRef(null);
  useReveal(ref);
  return (
    <section className="chef-section" id="chef" ref={ref}>
      <div className="chef-bg-text">CHEF</div>
      <div className="reveal">
        <div className="chef-portrait-wrap">
          <img
            src="/chef.jpg"
            alt="Chef Julien Marceau"
            className="chef-portrait"
          />
          <div className="chef-portrait-overlay" />
        </div>
        <p className="chef-quote">
          &thinsp;Cooking is not about perfection. It is about the relentless pursuit of truth — in the ingredient,
          in the technique, in the silence between bites.&thinsp;
        </p>
        <div className="chef-ornament" />
        <p className="chef-name">Julien Marceau</p>
        <p className="chef-title">Executive Chef &amp; Co-Founder · ✦ ✦ ✦ Michelin</p>
      </div>
    </section>
  );
}

function Gallery() {
  const ref = useRef(null);
  useReveal(ref);
  return (
    <section className="section gallery-section" id="gallery">
      <div className="gallery-inner" ref={ref}>
        <div className="reveal" style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <p className="section-label">The Experience</p>
          <h2 className="section-title">Gallery</h2>
        </div>
        <div className="gallery-grid">
          {GALLERY_ITEMS.map((item, i) => (
            <div className="gallery-item reveal" key={i} style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="gallery-box" style={{ position: 'relative', overflow: 'hidden' }}>
                <img
                  src={item.img}
                  alt={item.label}
                  style={{
                    position: 'absolute', inset: 0,
                    width: '100%', height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.6s cubic-bezier(0.23,1,0.32,1)',
                  }}
                />
                <div style={{
                  position: 'absolute', inset: 0,
                  background: 'linear-gradient(to top, rgba(10,10,10,0.65) 0%, transparent 55%)',
                }} />
                <span className="gallery-label" style={{ position: 'relative', zIndex: 1 }}>{item.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Reservations({ sectionRef }) {
  const [form, setForm] = useState({ name: '', email: '', date: '', time: '', guests: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const ref = useRef(null);
  useReveal(ref);

  const handleChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="section reserve-section" id="reserve" ref={sectionRef}>
      <div className="reserve-inner" ref={ref}>
        <div className="reveal" style={{ textAlign: 'center' }}>
          <p className="section-label">Join Us</p>
          <h2 className="section-title">Reserve a Table</h2>
          <div className="divider" style={{ margin: '0 auto 1rem' }} />
          <p style={{ fontSize: '0.85rem', color: 'rgba(245,240,232,0.5)', lineHeight: 1.8 }}>
            We seat a limited number of guests each evening to ensure every visit is exceptional.<br />
            For parties of 8 or more, please contact us directly.
          </p>
        </div>

        {submitted ? (
          <div className="reveal" style={{ textAlign: 'center', marginTop: '3rem', padding: '3rem' }}>
            <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', color: 'var(--gold)', marginBottom: '1rem' }}>
              Thank you, {form.name || 'Guest'}.
            </p>
            <p style={{ color: 'rgba(245,240,232,0.6)', fontSize: '0.9rem' }}>
              Your reservation request has been received. We will confirm via email within 2 hours.
            </p>
          </div>
        ) : (
          <form className="reserve-form reveal" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input name="name" className="form-input" placeholder="Your name" value={form.name} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input name="email" type="email" className="form-input" placeholder="your@email.com" value={form.email} onChange={handleChange} required />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Date</label>
                <input name="date" type="date" className="form-input" value={form.date} onChange={handleChange} required
                  style={{ colorScheme: 'dark' }} />
              </div>
              <div className="form-group">
                <label className="form-label">Preferred Time</label>
                <select name="time" className="form-input" value={form.time} onChange={handleChange} required
                  style={{ appearance: 'none', cursor: 'pointer', background: 'transparent' }}>
                  <option value="" disabled style={{ background: '#1a1a1a' }}>Select time</option>
                  {['18:00','18:30','19:00','19:30','20:00','20:30','21:00','21:30'].map(t => (
                    <option key={t} value={t} style={{ background: '#1a1a1a' }}>{t}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Number of Guests</label>
                <select name="guests" className="form-input" value={form.guests} onChange={handleChange} required
                  style={{ appearance: 'none', cursor: 'pointer', background: 'transparent' }}>
                  <option value="" disabled style={{ background: '#1a1a1a' }}>Guests</option>
                  {[1,2,3,4,5,6,7].map(n => (
                    <option key={n} value={n} style={{ background: '#1a1a1a' }}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>
                  ))}
                </select>
              </div>
              <div className="form-group" />
            </div>
            <div className="form-row">
              <div className="form-group full">
                <label className="form-label">Special Requests</label>
                <textarea name="message" className="form-textarea" placeholder="Dietary requirements, special occasions, seating preferences…" value={form.message} onChange={handleChange} />
              </div>
            </div>
            <button type="submit" className="form-submit">Confirm Reservation</button>
          </form>
        )}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div>
          <div className="footer-logo">NOIR & GOLD</div>
          <p className="footer-tagline">
            A Mayfair culinary atelier.<br />
            Three Michelin Stars · Est. 2018
          </p>
          <div className="footer-socials">
            {[['𝕏','#'],['ⓘ','#'],['𝔽','#'],['▶','#']].map(([icon, href], i) => (
              <a key={i} href={href} className="social-icon" aria-label={`Social ${i}`}>{icon}</a>
            ))}
          </div>
        </div>
        <div>
          <p className="footer-heading">Visit Us</p>
          <p className="footer-text">
            14 Berkeley Square<br />
            Mayfair, London<br />
            W1J 6BR
          </p>
        </div>
        <div>
          <p className="footer-heading">Hours</p>
          <p className="footer-text">
            Tuesday – Saturday<br />
            Dinner: 18:00 – 22:30<br />
            <br />
            Sunday<br />
            Lunch: 12:00 – 15:00
          </p>
        </div>
      </div>
      <div className="footer-bottom">
        <p className="footer-copy">© 2025 Noir & Gold. All rights reserved.</p>
        <div className="footer-legal">
          <a>Privacy Policy</a>
          <a>Terms & Conditions</a>
          <a>Accessibility</a>
        </div>
      </div>
    </footer>
  );
}

// ─────────────────────────────────────────────
// HOOK: scroll reveal
// ─────────────────────────────────────────────
function useReveal(ref) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reveals = el.querySelectorAll ? el.querySelectorAll('.reveal') : [];
    const allEls = el.classList.contains('reveal') ? [el, ...reveals] : reveals;

    const obs = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } }),
      { threshold: 0.12 }
    );
    allEls.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, [ref]);
}

// ─────────────────────────────────────────────
// APP
// ─────────────────────────────────────────────
export default function App() {
  const menuRef    = useRef(null);
  const reserveRef = useRef(null);

  const handleNavClick = (id) => {
    const map = {
      about:   document.getElementById('about'),
      menu:    document.getElementById('menu'),
      chef:    document.getElementById('chef'),
      gallery: document.getElementById('gallery'),
      reserve: document.getElementById('reserve'),
    };
    map[id]?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <GlobalStyles />
      <Navbar onNavClick={handleNavClick} />
      <main>
        <Hero refs={{ menu: menuRef, reserve: reserveRef }} />
        <About />
        <MenuSection sectionRef={menuRef} />
        <ChefSection />
        <Gallery />
        <Reservations sectionRef={reserveRef} />
      </main>
      <Footer />
    </>
  );
}

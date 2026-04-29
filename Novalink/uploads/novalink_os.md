# NOVALINK OS — FULL PRODUCT & BUILD DOCUMENT

## 1. OVERVIEW

Novalink OS is a mobile-first SaaS platform that monetises internet access across distributed physical locations.

### Core model:
- Install Starlink internet at partner locations for free
- Convert each location into a paid WiFi hub
- Users access internet via a mobile app using a location code
- Users purchase data bundles through a wallet system
- Novalink earns revenue from usage and shares with partners

This transforms Novalink from an internet provider into a scalable digital platform.

---

## 2. CORE CONCEPT

Each physical location becomes a **node** in the Novalink network.

### Users:
- Open the app
- Enter a location code OR select nearby hotspot
- Purchase data
- Connect to WiFi

### Partners:
- Get free internet installation
- Earn revenue share
- Access analytics dashboard

### Novalink:
- Controls access layer
- Owns payments
- Owns usage data

---

## 3. TARGET USERS

### Phase 1:
- Universities
- Students

### Phase 2:
- Hotels / hostels
- Co-working spaces

### Phase 3:
- Cafés
- Public spaces
- Neighbourhood networks

---

## 4. USER FLOW

1. User signs up / logs in  
2. User sees:
   - Wallet balance
   - Nearby locations OR enters location code  

3. User enters code (e.g. `NOVA-UNI-001`)  

4. System loads:
   - Location name
   - Pricing
   - Speed  

5. User selects data bundle:
   - 1 hour
   - 1 day
   - 1 week  

6. Payment is deducted from wallet  

7. Session begins:
   - Timer starts
   - Internet access unlocked  

---

## 5. CORE FEATURES (MVP)

### 5.1 Authentication
- Email login
- Google login

### 5.2 Wallet System
- Users can add funds (mock for MVP)
- Balance stored in database
- Deduct funds when purchasing data

### 5.3 Location Code System
Each location has:
- Unique code (e.g. `NOVA-UNI-001`)
- Name
- Pricing tiers
- Speed limit

### 5.4 Data Purchase System
Bundles:
- 1 hour
- 1 day
- 1 week

Logic:
- Deduct wallet
- Start session
- Store transaction

### 5.5 Session Tracking
- Track:
  - Start time
  - Duration
  - Remaining time
- Countdown timer in UI
- Expire access when time ends

### 5.6 User Dashboard
Displays:
- Wallet balance
- Active session
- Remaining time/data
- Location name

### 5.7 Admin Dashboard (Basic)
- View all locations
- Add/edit location codes
- View revenue per location
- View active users

---

## 6. BUSINESS MODEL

### Revenue Streams:
1. User payments (primary)
2. Revenue share with partners (e.g. 70/30 split)
3. SaaS subscription (future)

---

## 7. PRODUCT PHILOSOPHY

### Must be:
- Mobile-first
- Extremely simple
- Low data usage
- Fast loading
- Works in low bandwidth environments

### Avoid:
- Complex dashboards
- Heavy UI
- Desktop-first design

---

## 8. TECH STACK (MVP)

### Frontend:
- React / Next.js

### Backend:
- Firebase or Supabase

### Database:
- Users
- Wallet balances
- Locations
- Sessions

### Payments:
- Mock payments (MVP)
- Real integrations later (Stripe + local methods)

---

## 9. DATABASE STRUCTURE (SIMPLE)

### Users:
- id
- email
- balance

### Locations:
- id
- code
- name
- price_tiers
- speed

### Sessions:
- id
- user_id
- location_id
- start_time
- duration
- status

---

## 10. CLAUDE BUILD PROMPTS

### MASTER BUILD PROMPT

Build a mobile-first web app called "Novalink OS".

Core functionality:

1. User Authentication  
- Email and Google login  
- Simple onboarding  

2. Wallet System  
- Users can add balance  
- Store balance in database  
- Display balance on dashboard  

3. Location Code System  
- Input field for "Location Code"  
- Match code to database  
- Load location details (name, pricing, speed)  

4. Data Purchase System  
- Show available bundles:
  - 1 hour
  - 1 day
  - 1 week  
- Deduct from wallet  
- Store active session  

5. Session Tracking  
- Track:
  - Start time
  - Duration
  - Remaining time  
- Display countdown  

6. UI Requirements  
- Clean, minimal, mobile-first  
- Inspired by fintech apps  
- Fast loading, low data usage  

7. Backend  
- Use Firebase or Supabase  
- Store:
  - Users
  - Wallet balances
  - Locations
  - Sessions  

8. Admin Panel (basic)  
- View all locations  
- View revenue per location  
- Add/edit location codes  

Keep everything simple and MVP-ready.

---

### LOCATION SYSTEM PROMPT

Create a location-based access system:

Each location should have:
- Unique code (e.g. NOVA-UNI-001)
- Name
- Price tiers
- Speed limit

When user enters code:
- Fetch location
- Display pricing
- Allow purchase

Store all locations in database.

---

### PAYMENT LOGIC PROMPT

Build wallet logic:

- Users can add funds (mock payments for MVP)
- Store balance
- When buying data:
  - Deduct balance
  - Start session
- Prevent purchase if insufficient funds

---

### SESSION TIMER PROMPT

Build a session timer:

- Start when user buys data
- Show countdown in UI
- Expire session when time runs out
- Store session in database

---

## 11. MVP BUILD PLAN

### Phase 1:
- Authentication
- Wallet
- Location code input
- Purchase flow

### Phase 2:
- Session tracking
- Admin dashboard

### Phase 3:
- Payments integration
- Multi-location scaling

---

## 12. GO-TO-MARKET PLAN

### Step 1:
- Deploy in ONE university

### Step 2:
- Test pricing + behaviour

### Step 3:
- Refine product

### Step 4:
- Expand to 3–5 locations

### Step 5:
- Raise funding

---

## 13. LONG-TERM VISION

Novalink becomes:
- A network of connected internet nodes
- A monetisation platform
- A data layer across Africa

### Future expansions:
- Advertising layer
- Fintech wallet
- Education tools
- Smart bandwidth AI

---

## FINAL SUMMARY

Novalink OS is not just:
- Internet
- SaaS

It is:
A scalable digital infrastructure platform that controls access, payments, and data across physical locations.

Focus on simplicity, speed, and real-world usability.

Build fast. Test fast. Scale smart.

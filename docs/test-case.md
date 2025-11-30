# ✅ Test Cases

Este documento contiene todos los test cases funcionales y de API implementados en el proyecto.  
Todos los escenarios están automatizados con **Cypress + Cucumber**.

---

# 🌐 API — PokeAPI

Base URL:  
https://pokeapi.co/api/v2

---

## 1) Search should return Pokémon results (positive)
**Steps:**
1. GET `/pokemon/pikachu`

**Expected Result:**
- Status **200**
- La respuesta contiene datos válidos del Pokémon
- Existe al menos **un resultado**

---

## 2) Pokémon types exist (positive)
**Steps:**
1. GET `/type`

**Expected Result:**
- Status **200**
- `results` es una lista **no vacía** de tipos Pokémon

---

## 3) Pokémon regions exist (positive)
**Steps:**
1. GET `/region`

**Expected Result:**
- Status **200**
- Lista de regiones **no vacía**

---

## 4) Type schema validation — Required fields exist
**Steps:**
1. GET `/type`

**Expected Result:**
Cada tipo contiene los campos obligatorios:
- `name`
- `url`

---

# 🛒 CART — SauceDemo Web App

Base URL:  
https://www.saucedemo.com

---

## 5) Add one product to the cart
**Precondition:** Logged in as `standard_user` / `secret_sauce`.

**Steps:**
1. Agregar el producto `"Sauce Labs Backpack"`

**Expected Result:**
- Cart badge muestra **1**

---

## 6) Add multiple products to the cart
**Steps:**
1. Agregar `"Sauce Labs Backpack"`
2. Agregar `"Sauce Labs Bike Light"`

**Expected Result:**
- Cart badge muestra **2**

---

## 7) Remove product from the cart
**Steps:**
1. Log in como `standard_user`
2. Agregar `"Sauce Labs Backpack"`
3. Ir al carrito
4. Remover el producto

**Expected Result:**
- Carrito vacío
- Badge no visible

---

# 🔐 LOGIN — SauceDemo Web App

---

## 8) Successful login with standard user
**Steps:**
1. Navegar a la página de login
2. Username: `standard_user`
3. Password: `secret_sauce`
4. Presionar Login

**Expected Result:**
- Redirección a `/inventory.html`
- El título **"Products"** se muestra correctamente

---

## 9) Login with locked user
**Steps:**
1. Username: `locked_out_user`
2. Password: `secret_sauce`
3. Presionar Login

**Expected Result:**
- Se muestra el mensaje:  
  *"Epic sadface: Sorry, this user has been locked out."*

---

## 10) Intentional fail — Evidence demonstration
**Steps:**
1. Navegar al login
2. Login con credenciales válidas
3. Validar incorrectamente la URL `/inventory` (intencional)

**Expected Result:**
- El test falla intencionalmente
- Cypress genera screenshots y video como evidencia

---

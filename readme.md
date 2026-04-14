# Vue 3 Learning & Projects Repository

Welcome to my Vue.js projects repository! This collection of applications was built while learning Vue 3 from the ground up.

Having previously established a solid foundation in CSS and Tailwind, diving into Vue 3 was the natural next step to building modern, reactive user interfaces. Mastering these component-based frontend architectures is directly setting the stage for more complex applications that I wish to build in future. These skills were also immediately applicable to the frontend architecture of my full-stack MAD2 project integrating Vue.js with Flask and SQLite.

## 🧠 What I Learned

Throughout this journey, I transitioned from basic reactivity concepts to advanced state management and routing. Key concepts mastered include:

* **Vue 3 Composition API:** Utilizing `setup`, `ref`, `computed`, and `watch` for encapsulated, reactive logic.
* **Template Syntax & Directives:** Mastering data binding (`v-model`), conditional rendering (`v-if`, `v-show`), and list rendering (`v-for`).
* **Component Architecture:** Passing data via `defineProps`, sending custom events with `defineEmits`, and building flexible layouts using default and named `<slot>`s.
* **Composables:** Extracting and reusing stateful logic across multiple components.
* **Global State Management (Pinia):** Moving beyond prop drilling to share state across an entire application natively.
* **Vue Router:** Implementing static and dynamic routing, parameter passing, 404 fallback pages, and protecting authenticated paths with global route guards.
* **Advanced Vue Features:** Utilizing `<Transition>` for smooth UI animations, `<KeepAlive>` to retain component state upon switching, and `<Teleport>` for absolute positioning (like Toast notifications).
* **Styling:** Seamlessly integrating Tailwind CSS within Single File Components (SFCs) for rapid, utility-first styling.

---

## 🚀 Projects Overview

Here are the 7 projects included in this repository, stepping from fundamental concepts to advanced frontend logic. 

### 1. Counter App (CDN)
A basic introduction to Vue.js using a simple CDN script drop-in. This project covers the bare minimum requirements to get Vue running in an HTML file and introduces basic reactivity and click events.

[![View Demo](https://img.shields.io/badge/View_Demo-733131?style=for-the-badge&logo=vercel&logoColor=white)](https://yathaarta.github.io/Learning-CSS/14_DarkWeb-Styled-StaticPage.html)

### 2. Counter App (CLI/Vite)
Rebuilding the counter application, but this time utilizing Vite and the Vue CLI. This introduces the standard Single File Component (SFC) structure (`.vue` files) used in modern production environments.

[![View Demo](https://img.shields.io/badge/View_Demo-317369?style=for-the-badge&logo=vercel&logoColor=white)](https://yathaarta.github.io/Learning-CSS/14_DarkWeb-Styled-StaticPage.html)

### 3. Task Manager (Todo App)
A fully functional To-Do application diving deep into two-way data binding and list rendering. Features include adding, editing, completing, and removing tasks, filtering via computed properties, and saving state permanently using Local Storage.

[![View Demo](https://img.shields.io/badge/View_Demo-273747?style=for-the-badge&logo=vercel&logoColor=white)](https://yathaarta.github.io/Learning-CSS/14_DarkWeb-Styled-StaticPage.html)

### 4. Courses Hub App
A complex application focused heavily on component communication. This app demonstrates how to extract reusable UI components (like generic cards and buttons), manage loading/skeleton states, simulate API data fetching, and extract shared logic into composables.

[![View Demo](https://img.shields.io/badge/View_Demo-733E31?style=for-the-badge&logo=vercel&logoColor=white)](https://yathaarta.github.io/Learning-CSS/14_DarkWeb-Styled-StaticPage.html)

### 5. Pinia Counter
An introduction to central state management. This project proves why composables aren't always enough for shared data and demonstrates how to configure and use **Pinia** to sync state (like a shopping cart or counter) across completely separate components.

[![View Demo](https://img.shields.io/badge/View_Demo-315D73?style=for-the-badge&logo=vercel&logoColor=white)](https://yathaarta.github.io/Learning-CSS/14_DarkWeb-Styled-StaticPage.html)

### 6. Shop Router App
A dummy e-commerce interface built specifically to learn **Vue Router**. It covers navigating between pages, passing dynamic product IDs in the URL, handling missing paths with a 404 page, and utilizing route guards to bounce unauthenticated users away from an Admin dashboard.

[![View Demo](https://img.shields.io/badge/View_Demo-313773?style=for-the-badge&logo=vercel&logoColor=white)](https://yathaarta.github.io/Learning-CSS/14_DarkWeb-Styled-StaticPage.html)

### 7. Vue Preferences App
An advanced settings dashboard that ties complex UI behaviors together. It utilizes `<KeepAlive>` so form data isn't lost when switching tabs, `<Transition>` to smoothly cross-fade between active components, and `<Teleport>` to trigger beautiful, self-dismissing Toast notifications globally.

[![View Demo](https://img.shields.io/badge/View_Demo-273747?style=for-the-badge&logo=vercel&logoColor=white)](https://learning-vue3-five.vercel.app/)
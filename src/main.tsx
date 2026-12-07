import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './index.css'
import Layout from './components/Layout'
import Home from './pages/Home'
import { Products, Applications, Projects, About, Contact, NotFound } from './pages/Others'
createRoot(document.getElementById('root')!).render(<React.StrictMode>
  <BrowserRouter basename={import.meta.env.BASE_URL}><Routes><Route element={<Layout />}>
    <Route index element={<Home />} /><Route path="products" element={<Products />} /><Route path="applications" element={<Applications />} />
    <Route path="projects" element={<Projects />} /><Route path="about" element={<About />} /><Route path="contact" element={<Contact />} /><Route path="*" element={<NotFound />} />
  </Route></Routes></BrowserRouter></React.StrictMode>)

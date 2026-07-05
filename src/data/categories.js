import {
  FaUtensils,
  FaBus,
  FaShoppingBag,
  FaFilm,
  FaGraduationCap,
  FaBriefcaseMedical,
  FaFileInvoiceDollar,
  FaEllipsisH,
} from 'react-icons/fa'

// Single source of truth for categories: name, icon, and an accent color
// used across the dashboard, list tags, and filters so every part of the
// app agrees on what "Food" or "Bills" looks like.
export const CATEGORIES = [
  { name: 'Food', icon: FaUtensils, color: '#C1502E' },
  { name: 'Transport', icon: FaBus, color: '#2F6F5E' },
  { name: 'Shopping', icon: FaShoppingBag, color: '#8A5CB8' },
  { name: 'Entertainment', icon: FaFilm, color: '#B8862F' },
  { name: 'Education', icon: FaGraduationCap, color: '#2E6FA7' },
  { name: 'Medical', icon: FaBriefcaseMedical, color: '#B84A6B' },
  { name: 'Bills', icon: FaFileInvoiceDollar, color: '#4A6B8A' },
  { name: 'Others', icon: FaEllipsisH, color: '#6B6B6B' },
]

export const getCategory = (name) =>
  CATEGORIES.find((c) => c.name === name) || CATEGORIES[CATEGORIES.length - 1]

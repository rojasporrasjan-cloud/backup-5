// lib/types/sale.ts
import { Timestamp } from "firebase/firestore";

export const saleStatuses = ['consulta', 'reservado', 'pagado', 'entregado', 'cancelado'] as const;
export type SaleStatus = typeof saleStatuses[number];

// --- NUEVA ESTRUCTURA PARA EL CUPÓN ---
export type WelcomeCoupon = {
  code: string; // El código único, ej: BIENVENIDOLUNA15
  discount: number; // El porcentaje de descuento, ej: 15
  status: 'active' | 'used'; // Para controlar que sea de un solo uso
};

export type Sale = {
  id?: string;
  pigId: string;
  pigName: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  customerId?: string;
  
  // --- NUEVO CAMPO PARA EL CUPÓN DE BIENVENIDA ---
  welcomeCoupon?: WelcomeCoupon;

  saleDate: Timestamp;
  price: number;
  status: SaleStatus;
  notes?: string;
  createdAt?: Timestamp;
};
// lib/firebase/sales.ts
import { db } from './client';
import { collection, addDoc, doc, updateDoc, deleteDoc, serverTimestamp, runTransaction, getDoc, writeBatch, query, where, getDocs } from 'firebase/firestore';
import { Sale, WelcomeCoupon } from '../types/sale';
import { milestoneTemplates } from '../milestoneTemplates';
import { Milestone } from '../types/pig';

export const addSale = async (saleData: Omit<Sale, 'id'>) => {
  const salesCollection = collection(db, 'sales');
  // Obtenemos el nombre del cerdito antes de guardarlo
  const pigDoc = await getDoc(doc(db, 'pigs', saleData.pigId));
  const pigName = pigDoc.exists() ? pigDoc.data().name : 'N/A';
  
  await addDoc(salesCollection, { 
    ...saleData, 
    pigName: pigName, // Aseguramos que el nombre esté aquí
    createdAt: serverTimestamp() 
  });
};

export const updateSale = async (saleId: string, saleData: Omit<Sale, 'id'>) => {
  const saleRef = doc(db, 'sales', saleId);
  await runTransaction(db, async (transaction) => {
    const saleDoc = await transaction.get(saleRef);
    if (!saleDoc.exists()) throw new Error("¡La venta no existe!");
    
    const originalStatus = saleDoc.data().status;
    const newStatus = saleData.status;

    // Lógica para el cupón
    if (newStatus === 'entregado' && originalStatus !== 'entregado' && !saleDoc.data().welcomeCoupon) {
        const pigName = saleData.pigName.split(' ')[0].toUpperCase();
        const couponCode = `BIENVENIDO${pigName}15`;
        (saleData as Sale).welcomeCoupon = {
            code: couponCode,
            discount: 15,
            status: 'active',
        };
    }
    
    transaction.update(saleRef, { ...saleData, updatedAt: serverTimestamp() });

    const pigRef = doc(db, 'pigs', saleData.pigId);
    if (newStatus === 'reservado' || newStatus === 'pagado' || newStatus === 'entregado') {
        transaction.update(pigRef, { status: 'vendido', ownerId: saleData.customerId || null });
        
        if(newStatus === 'entregado' || newStatus === 'pagado') {
             const adoptionTemplate = milestoneTemplates.find(t => t.key === 'adopcion')!;
             const adoptionMilestone: Milestone = {
                id: `sale-${saleId}`,
                date: saleData.saleDate,
                title: adoptionTemplate.title,
                description: `¡El día más feliz! ${saleData.customerName} me dio un nuevo hogar.`,
                icon: adoptionTemplate.icon,
            };
            transaction.update(pigRef, { milestones: [adoptionMilestone] });
        }
    } else if (newStatus === 'cancelado' && originalStatus !== 'cancelado') {
        transaction.update(pigRef, { status: 'disponible', ownerId: null });
    }
  });
};

export const deleteSale = async (saleId: string) => {
  const saleRef = doc(db, 'sales', saleId);
  const saleDoc = await getDoc(saleRef);
  if (saleDoc.exists()) {
    const pigId = saleDoc.data().pigId;
    const pigRef = doc(db, 'pigs', pigId);
    await updateDoc(pigRef, { status: 'disponible', ownerId: null });
    await deleteDoc(saleRef);
  } else {
    throw new Error("Venta no encontrada para eliminar.");
  }
};
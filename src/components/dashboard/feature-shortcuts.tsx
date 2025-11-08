'use client';

import { Camera, Barcode, ChefHat, Wallet } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

const features = [
  { href: '/scan-food', icon: Camera, label: 'Camera' },
  { href: '/scan-product', icon: Barcode, label: 'Barcode' },
  { href: '/cook', icon: ChefHat, label: 'Cook' },
  { href: '/budget', icon: Wallet, label: 'Budget' },
];

export default function FeatureShortcuts() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4, duration: 0.5, staggerChildren: 0.1 }}
      className="grid grid-cols-4 gap-4 text-center"
    >
      {features.map((feature, index) => (
        <motion.div
          key={feature.label}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Link href={feature.href} className="flex flex-col items-center gap-2">
            <div className="bg-secondary p-4 rounded-full shadow-md">
              <feature.icon className="h-8 w-8 text-primary" />
            </div>
            <p className="font-semibold text-sm">{feature.label}</p>
          </Link>
        </motion.div>
      ))}
    </motion.div>
  );
}

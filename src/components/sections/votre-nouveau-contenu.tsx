'use client';

import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, Star } from 'lucide-react';

export function VotreNouveauContenu() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge variant="glass-gold" className="mb-4">
            ✨ Nouvelle Page
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold font-display text-white mb-6">
            Votre Nouveau{" "}
            <span className="bg-gradient-to-r from-accent-gold to-yellow-400 bg-clip-text text-transparent">
              Contenu
            </span>
          </h1>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            Cette page démontre que les éléments fixes (menu, boutons) restent en place.
          </p>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Card variant="glass" className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <Star className="w-6 h-6 text-accent-gold" />
                <h3 className="text-xl font-bold text-white">Fonctionnalité 1</h3>
              </div>
              <p className="text-white/70 mb-4">
                Votre contenu personnalisé s&apos;affiche ici
              </p>
              <Button variant="glass-gold">
                En savoir plus
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <Card variant="glass" className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <Star className="w-6 h-6 text-accent-violet" />
                <h3 className="text-xl font-bold text-white">Fonctionnalité 2</h3>
              </div>
              <p className="text-white/70 mb-4">
                Le menu en bas reste également fixe et fonctionnel sur toutes les pages.
              </p>
              <Button variant="glass-violet">
                Découvrez l&apos;avenir du sport premium
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
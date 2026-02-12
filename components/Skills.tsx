'use client';

import { motion } from 'framer-motion';
import { Database, Code2, Layout, Settings } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const skillGroups = [
    {
        title: "Languages",
        icon: Code2,
        skills: ["Python", "TypeScript", "JavaScript", "SQL", "C++", "Java"]
    },
    {
        title: "Frontend",
        icon: Layout,
        skills: ["React", "Next.js", "Tailwind CSS", "Framer Motion", "Three.js", "HTML5/CSS3"]
    },
    {
        title: "CS Fundamentals",
        icon: Database,
        skills: ["Data Structures", "Algorithms", "System Design", "OOP", "DBMS", "OS"]
    },
    {
        title: "Tools & DevOps",
        icon: Settings,
        skills: ["Git", "Docker", "PostgreSQL", "Node.js", "VS Code", "Linux"]
    }
];

export default function Skills() {
    return (
        <section id="skills" className="relative w-full py-24 px-6 md:px-12 bg-[#080808] border-t border-white/10">
            <div className="mb-16">
                <span className="font-mono text-sm text-[#505050]">
          // 04 SKILLS
                </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {skillGroups.map((group, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        viewport={{ once: true }}
                        className="p-8 border border-white/10 bg-[#111111] hover:bg-[#1a1a1a] transition-colors rounded-none flex flex-col h-full group"
                    >
                        <div className="mb-6 text-[#d4ff00]">
                            <group.icon size={32} strokeWidth={1.5} />
                        </div>
                        <h3 className="text-xl font-mono text-white mb-6 uppercase tracking-wider group-hover:text-[#d4ff00] transition-colors">
                            {group.title}
                        </h3>
                        <div className="flex flex-wrap gap-2 mt-auto">
                            {group.skills.map(skill => (
                                <Badge
                                    key={skill}
                                    variant="outline"
                                    className="text-xs cursor-help hover:border-[#d4ff00] hover:text-[#d4ff00] transition-colors"
                                    title={`Experienced with ${skill}`}
                                >
                                    {skill}
                                </Badge>
                            ))}
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}

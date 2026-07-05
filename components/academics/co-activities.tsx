'use client'

import { motion } from 'framer-motion'
import { Trophy, Users, Music, Zap } from 'lucide-react'

const activities = [
  {
    icon: Trophy,
    title: 'Sports & Athletics',
    items: ['Football', 'Volleyball', 'Tennis', 'Swimming', 'Athletics', 'Gymnastics'],
  },
  {
    icon: Music,
    title: 'Arts & Culture',
    items: ['Music Lessons', 'Drama Club', 'Visual Arts', 'Dance', 'Choir', 'Cultural Festivals'],
  },
  {
    icon: Users,
    title: 'Clubs & Societies',
    items: ['Debate Club', 'Robotics Club', 'Chess Club', 'Environmental Club', 'Community Service', 'Leadership'],
  },
  {
    icon: Zap,
    title: 'STEM Programs',
    items: ['Coding & Programming', 'Science Lab', 'Engineering Projects', 'Tech Innovation', 'Maker Space', 'Research'],
  },
]

export function CoActivities() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-poppins font-bold mb-4">
            Co-Curricular <span className="text-primary">Activities</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Beyond the classroom: developing talents, interests, and leadership
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {activities.map((activity, index) => {
            const Icon = activity.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-blue-50 to-white border border-primary/10 rounded-xl p-6 hover:shadow-lg transition-all duration-300 group"
              >
                <div className="p-3 bg-primary/10 rounded-lg mb-4 inline-block group-hover:bg-primary/20 transition-colors">
                  <Icon size={28} className="text-primary" />
                </div>

                <h3 className="text-xl font-poppins font-bold text-foreground mb-4">
                  {activity.title}
                </h3>

                <ul className="space-y-2">
                  {activity.items.map((item, i) => (
                    <li key={i} className="text-sm text-gray-600 flex items-center gap-2">
                      <span className="w-1 h-1 bg-accent rounded-full" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            )
          })}
        </div>

        {/* Benefits */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-16 bg-accent/5 rounded-2xl p-8 md:p-12 border border-accent/20"
        >
          <h3 className="text-2xl font-poppins font-bold mb-6 text-foreground">
            Why Co-Curricular Activities Matter
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <p className="font-semibold text-primary mb-2">Holistic Development</p>
              <p className="text-gray-600 text-sm">
                Activities complement academics, nurturing talents and building well-rounded individuals.
              </p>
            </div>
            <div>
              <p className="font-semibold text-primary mb-2">Skill Building</p>
              <p className="text-gray-600 text-sm">
                Leadership, teamwork, communication, and problem-solving skills developed through practical experience.
              </p>
            </div>
            <div>
              <p className="font-semibold text-primary mb-2">Confidence & Growth</p>
              <p className="text-gray-600 text-sm">
                Safe spaces to explore interests, discover passions, and build self-confidence through achievement.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

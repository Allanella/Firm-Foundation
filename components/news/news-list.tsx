'use client'

import { motion } from 'framer-motion'
import { Calendar, User, ArrowRight } from 'lucide-react'
import Link from 'next/link'

const newsArticles = [
  {
    id: 1,
    title: 'STEM Fair 2024 - Students Showcase Innovation',
    excerpt: 'Our students participated in an exciting STEM fair where they demonstrated impressive projects combining science, technology, engineering, and mathematics.',
    date: 'March 15, 2024',
    author: 'Mrs. Folake Adebayo',
    category: 'Events',
    content: 'This year\'s STEM fair was a resounding success with over 50 projects showcased by our talented students. The fair highlighted the innovative projects created by Primary students under the guidance of our Science and Technology departments.',
  },
  {
    id: 2,
    title: 'Excellence in Sports - Regional Championship Winners',
    excerpt: 'Firm Foundation students won the Regional Youth Sports Championship, demonstrating outstanding athletic abilities and team spirit.',
    date: 'March 10, 2024',
    author: 'Mr. Tunde Ogundeji',
    category: 'Sports',
    content: 'Our football team clinched the Regional Youth Championship title, showcasing exceptional teamwork and dedication. The victory is a testament to the hard work of our coaches and the determination of our young athletes.',
  },
  {
    id: 3,
    title: 'International Women\'s Day Celebration',
    excerpt: 'Students and staff celebrated International Women\'s Day with inspiring talks from successful women role models in various fields.',
    date: 'March 8, 2024',
    author: 'Mrs. Chioma Nwosu',
    category: 'Celebration',
    content: 'Our school celebrated International Women\'s Day with a special assembly featuring inspiring women from different professions. Students learned about breaking barriers and achieving excellence.',
  },
  {
    id: 4,
    title: 'New STEM Lab Opens - Enhancing Learning',
    excerpt: 'We are excited to announce the opening of our state-of-the-art STEM laboratory with modern equipment for hands-on learning.',
    date: 'February 28, 2024',
    author: 'Dr. Adekunle Olatunji',
    category: 'Facilities',
    content: 'Our newly constructed STEM laboratory is equipped with the latest technology and equipment. Students now have better facilities for conducting experiments and practical learning in science and technology.',
  },
  {
    id: 5,
    title: 'Creative Writing Competition - Winners Announced',
    excerpt: 'Congratulations to our creative writing champions! Several students showcased exceptional writing talents in our annual competition.',
    date: 'February 20, 2024',
    author: 'Miss Zainab Hassan',
    category: 'Academics',
    content: 'Our annual creative writing competition celebrated young literary talents. Students presented compelling stories that demonstrated creativity, imagination, and excellent command of language.',
  },
  {
    id: 6,
    title: 'Environmental Sustainability Project Launched',
    excerpt: 'Firm Foundation launches a comprehensive environmental sustainability program involving students, staff, and parents.',
    date: 'February 10, 2024',
    author: 'Mrs. Amara Adeyemi',
    category: 'Community',
    content: 'We launched our environmental sustainability initiative to teach students the importance of conservation and responsible environmental stewardship. The program includes recycling, gardening, and eco-friendly practices.',
  },
]

export function NewsList() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="grid lg:grid-cols-3 gap-8"
        >
          {/* Main Featured Article */}
          <div className="lg:col-span-2">
            {newsArticles.slice(0, 1).map((article, index) => (
              <motion.article
                key={article.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-blue-50 to-white border border-primary/10 rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 mb-8"
              >
                <div className="p-8">
                  <div className="flex items-center gap-4 mb-4">
                    <span className="px-3 py-1 bg-primary text-primary-foreground text-xs font-bold rounded-full">
                      {article.category}
                    </span>
                    <span className="text-sm text-gray-600">Featured</span>
                  </div>

                  <h2 className="text-3xl font-poppins font-bold text-foreground mb-4">
                    {article.title}
                  </h2>

                  <p className="text-gray-700 leading-relaxed mb-6">
                    {article.content}
                  </p>

                  <div className="flex items-center gap-6 text-sm text-gray-600 mb-6">
                    <div className="flex items-center gap-2">
                      <Calendar size={16} />
                      <span>{article.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <User size={16} />
                      <span>{article.author}</span>
                    </div>
                  </div>

                  <Link
                    href={`/news/${article.id}`}
                    className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all"
                  >
                    Read More <ArrowRight size={18} />
                  </Link>
                </div>
              </motion.article>
            ))}

            {/* Other Articles */}
            <div className="space-y-6">
              {newsArticles.slice(1).map((article, index) => (
                <motion.article
                  key={article.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: (index + 1) * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-all duration-300 group"
                >
                  <div className="flex justify-between items-start mb-3">
                    <span className="px-3 py-1 bg-gray-100 text-gray-700 text-xs font-semibold rounded-full">
                      {article.category}
                    </span>
                    <span className="text-xs text-gray-500">{article.date}</span>
                  </div>

                  <h3 className="text-lg font-poppins font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {article.title}
                  </h3>

                  <p className="text-gray-600 text-sm mb-4">
                    {article.excerpt}
                  </p>

                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500">{article.author}</span>
                    <Link
                      href={`/news/${article.id}`}
                      className="text-primary text-sm font-semibold hover:text-primary/80 transition"
                    >
                      Read More →
                    </Link>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Categories Widget */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-blue-50 to-white border border-primary/10 rounded-xl p-6 mb-8"
            >
              <h3 className="font-poppins font-bold text-foreground mb-4">Categories</h3>
              <div className="space-y-2">
                {Array.from(new Set(newsArticles.map((a) => a.category))).map(
                  (category) => (
                    <button
                      key={category}
                      className="block w-full text-left px-3 py-2 rounded-lg text-sm text-gray-700 hover:bg-primary/10 hover:text-primary transition-colors"
                    >
                      {category}
                    </button>
                  )
                )}
              </div>
            </motion.div>

            {/* Recent Posts Widget */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              viewport={{ once: true }}
              className="bg-white border border-gray-200 rounded-xl p-6"
            >
              <h3 className="font-poppins font-bold text-foreground mb-4">
                Latest Posts
              </h3>
              <div className="space-y-3">
                {newsArticles.slice(0, 5).map((article) => (
                  <Link
                    key={article.id}
                    href={`/news/${article.id}`}
                    className="block text-sm text-gray-700 hover:text-primary transition-colors"
                  >
                    <p className="font-semibold hover:underline">{article.title}</p>
                    <p className="text-xs text-gray-500">{article.date}</p>
                  </Link>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

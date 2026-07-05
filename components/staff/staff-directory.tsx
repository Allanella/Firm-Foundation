'use client'

import { motion } from 'framer-motion'

const staffMembers = [
  {
    name: 'Mr. Oligoi Simon',
    position: 'Headteacher',
    department: 'Administration',
    bio: 'Experienced educational leader with a strong track record in school management, curriculum oversight, and strategic development.',
    email: 'oligoisimon@firmfoundation.edu',
  },
  {
    name: 'Adatu Margret',
    position: 'Deputy Headteacher - Academics',
    department: 'Administration',
    bio: 'Dedicated to curriculum design and teacher development, ensuring high academic standards across all levels.',
    email: 'adatumargret@firmfoundation.edu',
  },
  {
    name: 'Lawrence Onanyang',
    position: 'Deputy Headteacher - Pastoral Care',
    department: 'Administration',
    bio: 'Focused on student welfare, discipline, and character development, fostering a supportive school environment.',
    email: 'lawrenceonanyang@firmfoundation.edu',
  },
  {
    name: 'Naturinda Immaculate',
    position: 'Head of Nursery',
    department: 'Nursery',
    bio: 'Passionate early childhood educator specializing in play-based learning and foundational development.',
    email: 'naturindaimmaculate@firmfoundation.edu',
  },
  {
    name: 'Okurut Micheal',
    position: 'Head of Primary School',
    department: 'Primary',
    bio: 'Committed to holistic primary education with a focus on strong foundational skills and character building.',
    email: 'okurutmicheal@firmfoundation.edu',
  },
  {
    name: 'Ayebazibwe Barbra',
    position: 'Head of English Department',
    department: 'Academics',
    bio: 'Experienced language educator focused on literacy development and building confident communicators.',
    email: 'ayebazibwebarbra@firmfoundation.edu',
  },
  {
    name: 'Masika Edreen',
    position: 'Head of Mathematics Department',
    department: 'Academics',
    bio: 'Enthusiastic mathematics educator dedicated to making numeracy engaging, practical, and accessible for every learner.',
    email: 'masikaedreen@firmfoundation.edu',
  },
  {
    name: 'Auma Megan',
    position: 'Head of Sciences Department',
    department: 'Academics',
    bio: 'Hands-on science educator committed to nurturing curiosity through practical, inquiry-based learning.',
    email: 'aumamegan@firmfoundation.edu',
  },
]

const getInitials = (name: string) =>
  name
    .replace(/^(Mr\.|Mrs\.|Miss|Dr\.)\s*/i, '')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0])
    .join('')
    .toUpperCase()

const departmentColors: Record<string, string> = {
  Administration: 'from-primary to-primary/70',
  Nursery: 'from-accent to-accent/70',
  Primary: 'from-sky-500 to-sky-400',
  Academics: 'from-violet-500 to-violet-400',
}

export function StaffDirectory() {
  return (
    <section className="relative py-24 bg-gradient-to-b from-slate-50 via-white to-slate-50 overflow-hidden">
      {/* Decorative background accents */}
      <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-primary/5 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 mb-4 text-xs font-semibold tracking-wide uppercase rounded-full bg-primary/10 text-primary">
            Our People
          </span>
          <h2 className="text-4xl md:text-5xl font-poppins font-bold mb-4 tracking-tight">
            Meet Our <span className="gradient-primary">Team</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Experienced educators and administrators dedicated to student success
          </p>
        </motion.div>

        {/* Staff Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {staffMembers.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: (index % 4) * 0.08 }}
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
              className="group relative rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:shadow-xl transition-shadow duration-300 overflow-hidden"
            >
              {/* Top accent bar */}
              <div className={`h-1.5 w-full bg-gradient-to-r ${departmentColors[member.department] ?? 'from-primary to-primary/70'}`} />

              <div className="p-6 flex flex-col items-center text-center">
                {/* Avatar */}
                <div
                  className={`h-16 w-16 rounded-full flex items-center justify-center text-white font-poppins font-bold text-lg mb-4 shadow-md bg-gradient-to-br ${departmentColors[member.department] ?? 'from-primary to-primary/70'} ring-4 ring-white group-hover:scale-105 transition-transform duration-300`}
                >
                  {getInitials(member.name)}
                </div>

                <h3 className="font-poppins font-bold text-base text-foreground mb-1">
                  {member.name}
                </h3>
                <p className="text-sm font-semibold text-primary mb-3">
                  {member.position}
                </p>

                <span className="inline-block px-3 py-1 mb-4 bg-accent/10 text-accent text-xs font-semibold rounded-full">
                  {member.department}
                </span>

                <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                  {member.bio}
                </p>

                <a
                  href={`mailto:${member.email}`}
                  className="mt-auto inline-flex items-center gap-1.5 text-sm text-primary font-semibold hover:text-accent transition-colors duration-200"
                >
                  Contact
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform duration-200"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-16 rounded-2xl border border-slate-200/80 bg-white/80 backdrop-blur-sm p-8 md:p-10 shadow-sm"
        >
          <h3 className="text-2xl font-poppins font-bold text-foreground mb-8 text-center">
            Our Commitment to Excellence
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Continuous Development',
                text: 'All staff members participate in regular professional development and training programs to stay updated with best practices in education.',
              },
              {
                title: 'Child-Centered Approach',
                text: 'Our team is trained in understanding individual learning styles and needs, ensuring personalized attention for every student.',
              },
              {
                title: 'Holistic Development',
                text: 'We focus on developing the whole child - intellectually, emotionally, socially, and physically.',
              },
            ].map((item, i) => (
              <div
                key={i}
                className="relative pl-5 border-l-2 border-primary/20 hover:border-accent transition-colors duration-300"
              >
                <h4 className="font-semibold text-primary mb-2">{item.title}</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
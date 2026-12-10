import { useScrollReveal } from '../hooks/useScrollReveal';
import { projects } from '../data/content';
import { Maximize, BedDouble, ArrowRight } from 'lucide-react';

export function Projects() {
  const { ref, isVisible } = useScrollReveal(0.1);

  return (
    <section className="py-24 bg-[#fbfbfd]" id="projects">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div ref={ref} className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <p className="text-sm font-semibold text-[#FFA600] uppercase tracking-wider mb-3">Готовые проекты</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
            Выберите <span className="gradient-text-blue">свой дом</span>
          </h2>
          <p className="text-lg text-[#86868b] max-w-2xl mx-auto">
            Одноэтажные дома до 180 м². Каждый проект можно адаптировать 
            под ваши пожелания.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={i} project={project} index={i} />
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-[#86868b] mb-4">Не нашли подходящий проект?</p>
          <a
            href="#calculator"
            className="inline-flex items-center gap-2 text-[#FFA600] font-medium hover:underline"
          >
            Разработаем индивидуальный проект
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const { ref, isVisible } = useScrollReveal(0.1);

  return (
    <div
      ref={ref}
      className={`group rounded-3xl overflow-hidden bg-white border border-gray-100 hover:shadow-2xl hover:-translate-y-1 transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${index * 0.15}s` }}
    >
      <div className="relative overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-[250px] sm:h-[280px] object-cover group-hover:scale-105 transition-transform duration-700"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        <div className="absolute top-4 right-4 glass rounded-full px-3 py-1">
          <span className="text-xs font-semibold text-[#1d1d1f]">{project.price}</span>
        </div>
        <div className="absolute bottom-4 left-4 flex gap-2">
          <span className="inline-flex items-center gap-1 bg-white/20 backdrop-blur-md text-white text-xs font-medium rounded-full px-3 py-1">
            <Maximize className="w-3 h-3" />
            {project.area}
          </span>
          <span className="inline-flex items-center gap-1 bg-white/20 backdrop-blur-md text-white text-xs font-medium rounded-full px-3 py-1">
            <BedDouble className="w-3 h-3" />
            {project.rooms}
          </span>
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold mb-2 group-hover:text-[#FFA600] transition-colors">
          {project.title}
        </h3>
        <p className="text-sm text-[#86868b] mb-4">{project.description}</p>
        <a
          href="#calculator"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#FFA600] hover:underline"
        >
          Подробнее о проекте
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
        </a>
      </div>
    </div>
  );
}

import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, Github } from 'lucide-react';

const projects = [
  {
    name: 'ADN Developer',
    type: 'Plataforma de oportunidades · Comunidade lusófona',
    description: 'Uma plataforma que aproxima estudantes e profissionais de oportunidades de carreira, eventos, hackathons, bolsas, startups e formação gratuita.',
    url: 'https://adndeveloper.com',
    image: '/3.jpg',
    accent: 'bg-[#E8EDE5]',
    label: 'Comunidade & carreira',
  },
  {
    name: 'HAGRIA Labs',
    type: 'Tecnologia · Inteligência artificial · Inovação',
    description: 'Uma empresa de tecnologia que desenvolve soluções digitais e produtos orientados por dados, com foco em inteligência artificial, agricultura e tecnologias emergentes.',
    url: 'https://hagrialabs.com',
    image: '/images/ui-agritech.jpg',
    accent: 'bg-[#E7EDE4]',
    label: 'Tecnologia aplicada',
  },
];

const technologyGroups = [
  {
    title: 'Frontend & Mobile',
    icons: 'html,css,js,ts,react,nextjs,angular,tailwind,reactnative',
    names: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Next.js', 'Angular', 'Tailwind CSS', 'React Native'],
  },
  {
    title: 'Backend & APIs',
    icons: 'nodejs,express,nestjs,python,fastapi,django,flask',
    names: ['Node.js', 'Express', 'NestJS', 'Python', 'FastAPI', 'Django', 'Flask'],
  },
  {
    title: 'Databases, Cloud & DevOps',
    icons: 'postgres,mysql,redis,firebase,supabase,docker,kubernetes,aws,azure,gcp,linux,grafana',
    names: ['PostgreSQL', 'MySQL', 'Redis', 'Firebase', 'Supabase', 'Docker', 'Kubernetes', 'AWS', 'Azure', 'Google Cloud', 'Linux', 'Grafana', 'Zabbix'],
  },
  {
    title: 'Tools & Workflow',
    icons: 'git,github,githubactions,gitlab,terraform,postman,figma,vscode',
    names: ['Git', 'GitHub', 'GitHub Actions', 'GitLab', 'Terraform', 'Postman', 'Figma', 'Visual Studio Code'],
  },
];

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-[#F7F7F5] text-[#171716]">
      <header className="mx-auto flex max-w-[1160px] items-center justify-between px-5 py-7 sm:px-8 lg:px-10">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-[#55534E] transition-colors hover:text-black">
          <ArrowLeft className="h-4 w-4" /> Voltar ao portfólio
        </Link>
        <a href="https://github.com/leandromalungo" target="_blank" rel="noreferrer" aria-label="GitHub" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/10 transition-colors hover:bg-white">
          <Github className="h-4 w-4" />
        </a>
      </header>

      <section className="mx-auto max-w-[1160px] px-5 pb-16 pt-12 sm:px-8 sm:pb-20 lg:px-10 lg:pt-16">
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#8A7764]">Trabalho seleccionado</p>
        <h1 className="mt-5 max-w-3xl text-[clamp(2.8rem,7vw,5.5rem)] font-semibold leading-[0.98] tracking-[-0.075em]">Projectos que estou a construir.</h1>
        <p className="mt-6 max-w-2xl text-[15px] leading-7 text-[#66625B] sm:text-base">Duas iniciativas que representam a minha visão sobre tecnologia: criar oportunidades e desenvolver soluções para desafios reais.</p>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {projects.map((project, index) => (
            <article key={project.name} className="group overflow-hidden rounded bg-white">
              <div className={`relative aspect-[16/10] overflow-hidden ${project.accent}`}>
                <img src={project.image} alt={project.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.025]" />
                <span className="absolute left-5 top-5 rounded bg-white/90 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#4F4B43]">{project.label}</span>
              </div>
              <div className="p-6 sm:p-8">
                <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#8A7764]">0{index + 1} / {project.type}</p>
                <h2 className="mt-3 text-2xl font-semibold tracking-[-0.05em] sm:text-3xl">{project.name}</h2>
                <p className="mt-4 min-h-[78px] text-sm leading-7 text-[#66625B]">{project.description}</p>
                <a href={project.url} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#171716] underline decoration-black/20 underline-offset-4 transition-colors hover:decoration-black">
                  Visitar projecto <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-black/[0.08] bg-white">
        <div className="mx-auto max-w-[1160px] px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#8A7764]">Stack tecnológico</p>
          <h2 className="mt-4 max-w-2xl text-3xl font-semibold leading-tight tracking-[-0.06em] sm:text-4xl">Tecnologias com que já trabalhei.</h2>
          <p className="mt-4 max-w-xl text-sm leading-7 text-[#66625B]">Uma visão geral das ferramentas e tecnologias que fazem parte da minha experiência prática, conforme apresentado no meu GitHub README.</p>

          <div className="mt-10 space-y-10">
            {technologyGroups.map((group) => (
              <div key={group.title} className="border-t border-black/[0.08] pt-6">
                <h3 className="text-sm font-semibold text-[#292824]">{group.title}</h3>
                <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-5">
                  <img
                    src={`https://skillicons.dev/icons?i=${group.icons}&theme=light&perline=9`}
                    alt={group.names.join(', ')}
                    className="max-w-full"
                    loading="lazy"
                  />
                  {group.title === 'Databases, Cloud & DevOps' && <img src="https://img.shields.io/badge/Zabbix-DC382D?style=for-the-badge&logo=zabbix&logoColor=white" alt="Zabbix" className="h-7" loading="lazy" />}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-black/[0.08] pt-7">
            <p className="text-xs text-[#77736C]">Tecnologias apresentadas no meu README do GitHub.</p>
            <a href="https://github.com/leandromalungo" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-[#171716]">Ver GitHub <ArrowUpRight className="h-4 w-4" /></a>
          </div>
        </div>
      </section>
    </main>
  );
}

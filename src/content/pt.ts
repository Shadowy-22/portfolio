import type { Content } from "./types";

export const pt: Content = {
  meta: {
    title: "Juan Bautista Aguilar | Desenvolvedor backend e full stack",
    description:
      "Crio aplicações web de ponta a ponta com Java, Spring Boot e React. Conheça meus projetos e minha trajetória.",
  },
  nav: {
    projects: "Projetos",
    path: "Trajetória",
    tech: "Tecnologias",
    about: "Sobre mim",
    contact: "Contato",
  },
  ui: {
    skip: "Ir para o conteúdo",
    home: "Juan Bautista Aguilar, início",
    menu: "Menu",
    language: "Idioma",
    all: "Todos",
    fullstack: "Full stack",
    frontend: "Frontend",
    withDemo: "Com demo",
    filterProjects: "Filtrar projetos",
    featured: "Destaque",
    position: "{n} de {total}",
    more: "Ver mais",
    code: "Código",
    viewCode: "Ver código",
    prevShot: "Captura anterior",
    nextShot: "Próxima captura",
    play: "Reproduzir o carrossel",
    pause: "Pausar o carrossel",
    close: "Fechar",
    backHome: "Voltar ao início",
    technologies: "Tecnologias",
  },
  hero: {
    role: "Desenvolvedor backend e full stack",
    text: "Crio aplicações web de ponta a ponta, desde uma API segura em Java e Spring Boot até uma interface clara em React. Mais de 3 anos desenvolvendo software.",
    cta: "Ver projetos",
  },
  projectsIntro:
    "Cada um me fez resolver um problema diferente. Escolha um para ver as telas, como funciona e com o que foi feito.",
  shots: {
    panel: "Painel",
    garita: "Portaria",
    historial: "Histórico",
    usuarios: "Login",
    devwebcamp: "Início",
    "devwebcamp-elegir": "Palestras",
    "devwebcamp-pase": "Ingresso",
    "devwebcamp-panel": "Painel",
    appsalon: "Serviços",
    "appsalon-resumen": "Resumo",
  },
  projects: {
    "control-de-accesos": {
      name: "Control de Accesos",
      tagline: "Entrada em condomínios",
      summary:
        "Plataforma que decide quem pode entrar em um condomínio fechado, e por quê. Fui o líder técnico de uma equipe de cinco pessoas e cuidei da segurança.",
      intro:
        "Um condomínio fechado precisa saber quem entra, se a documentação está em dia e quem autorizou. Este sistema resolve isso de ponta a ponta.",
      demoLabel: "Testar a demo",
      blocks: [
        {
          title: "Como funciona",
          paragraphs: [
            "As empresas cadastram seus trabalhadores com a documentação, e o operador de cada condomínio decide quem fica autorizado.",
            "Na portaria, o vigilante busca pelo número do documento e vê na hora se a pessoa pode entrar. Se não puder, vê o motivo.",
          ],
        },
        { image: "garita", caption: "A tela do vigilante, pensada para ser usada no celular." },
        {
          title: "Meu papel na equipe",
          items: [
            "Propus trabalhar com uma branch por história de usuário e Pull Requests revisados pela equipe.",
            "Distribuí tarefas e revisei código durante as doze semanas.",
            "Montei a base comum do projeto para que todos pudessem avançar em paralelo.",
            "Cuidei da segurança, da instalação e de boa parte da documentação.",
          ],
        },
        {
          title: "Um problema que resolvi",
          paragraphs: [
            "Com JWT, uma sessão continua válida até expirar, mesmo que você suspenda a pessoa. Em um sistema que controla acessos, isso não podia acontecer.",
            "Adicionei ao token um número de versão que é comparado a cada requisição. Se alguém é suspenso ou troca a senha, a sessão aberta é encerrada na hora.",
          ],
        },
        {
          title: "Como foi feito",
          items: [
            "O backend é uma API em Java com Spring Boot e Spring Security, com PostgreSQL como banco de dados.",
            "O frontend usa React e TypeScript, com tipos gerados a partir da documentação da API.",
            "Tudo é instalado com um único comando, graças ao Docker Compose e ao nginx.",
            "Testamos com mais de 400 testes automatizados e quase 500 casos de teste manuais.",
          ],
        },
        { image: "historial", caption: "O histórico de entradas e saídas, com filtros." },
        {
          title: "Depois da entrega",
          paragraphs: [
            "Continuei melhorando o sistema por conta própria: publiquei uma demo e a testei fora da equipe. Observar um usuário real navegando mostrou quais partes não ficavam claras à primeira vista.",
            "A partir disso, adicionei um guia para percorrê-la, busca e ordenação nas tabelas e mensagens mais claras, e corrigi um calendário que abria cortado.",
          ],
        },
        {
          title: "O resultado",
          paragraphs: [
            "Entregamos a versão 1.0 dois dias antes do prazo, com manual de instalação e documentação técnica. Hoje o sistema está no ar e continua recebendo melhorias.",
          ],
        },
      ],
    },
    "gestor-de-usuarios": {
      name: "Gestor de usuários",
      tagline: "Login e permissões",
      summary:
        "Login e permissões para conectar os sistemas de três equipes da universidade. Desenvolvi todo o frontend.",
      intro:
        "Três equipes da universidade criaram cada uma o seu sistema e os conectaram por meio de APIs. O nosso cuidava de quem pode entrar e do que pode fazer.",
      demoLabel: "Ver o site",
      blocks: [
        {
          title: "O que eu fiz",
          items: [
            "Desenvolvi todo o frontend com React, TypeScript e Material UI.",
            "Colaborei no backend, com Spring Boot e Spring Security.",
          ],
        },
        {
          title: "O resultado",
          paragraphs: [
            "Os três sistemas ficaram integrados e publicados em um servidor Linux da AWS. Coordenamos cada mudança entre as equipes, porque mexer em uma API afetava as demais.",
          ],
        },
      ],
    },
    devwebcamp: {
      name: "DevWebCamp",
      tagline: "Ingressos para um evento tech",
      summary:
        "Site para um evento de tecnologia, com palestras, inscrições e pagamentos. Programei tudo em PHP, do banco de dados à tela.",
      intro:
        "Um site para organizar um evento de tecnologia: divulga as palestras, inscreve os participantes e entrega o ingresso.",
      blocks: [
        {
          title: "Como funciona",
          items: [
            "Os participantes criam uma conta, confirmam por e-mail e escolhem um ingresso gratuito, virtual ou presencial.",
            "Os ingressos pagos são cobrados pelo PayPal, e cada inscrição gera um ingresso com seu próprio código.",
            "Quem vai presencialmente reserva suas palestras conforme as vagas disponíveis.",
            "A administração cadastra eventos e palestrantes, e acompanha receita, inscritos e vagas em um painel.",
          ],
        },
        {
          image: "devwebcamp-elegir",
          caption: "Quem vai presencialmente escolhe suas palestras e um brinde.",
        },
        {
          image: "devwebcamp-pase",
          caption: "O ingresso que cada participante recebe, com seu próprio código.",
        },
        { image: "devwebcamp-panel", caption: "O painel da organização, com receita, inscritos e vagas." },
        {
          title: "Como foi feito",
          paragraphs: [
            "Foi programado em PHP com arquitetura MVC e sem framework: o roteador e o acesso a dados com Active Record fazem parte do projeto. O banco de dados é MySQL, e as telas usam SASS e JavaScript.",
          ],
        },
      ],
    },
    appsalon: {
      name: "AppSalon",
      tagline: "Horários para um salão",
      summary:
        "Agendamento para um salão de cabeleireiro. O cliente escolhe serviços, dia e horário em três passos, e o salão vê sua agenda.",
      intro:
        "Um projeto de prática com uma ideia simples: marcar um horário no salão deve ser fácil e claro em cada passo.",
      blocks: [
        {
          title: "Como funciona",
          items: [
            "O cliente cria uma conta, confirma por e-mail e escolhe um ou mais serviços.",
            "Depois indica o dia e o horário, dentro do expediente, e revisa o resumo antes de confirmar.",
            "A administração vê os agendamentos de cada dia, com os dados do cliente e o total.",
            "Também pode adicionar, editar e excluir os serviços e seus preços.",
          ],
        },
        { image: "appsalon-resumen", caption: "O resumo antes de confirmar o agendamento." },
        {
          title: "Como foi feito",
          paragraphs: [
            "Foi programado em PHP com arquitetura MVC e sem framework, com MySQL como banco de dados. O agendamento acontece em uma única tela: o JavaScript busca os serviços e salva o agendamento por meio de uma API própria.",
          ],
        },
      ],
    },
  },
  path: {
    intro: "Estudo, trabalho e projetos: o que fiz em cada etapa e o que levei para a seguinte.",
    strengthLabel: "O que me trouxe:",
    items: [
      {
        when: "2023 – 2026",
        title: "Analista en Informática",
        note: "Analista de Sistemas, curso de 3 anos na UNSAdA, universidade pública da Argentina",
        text: "Uma base técnica sólida em programação, estruturas de dados, bancos de dados e redes, e também no que envolve o código: requisitos, design de software e gestão de projetos. Concluí as 23 disciplinas com média 9/10.",
        strength:
          "o hábito de analisar o problema, definir os requisitos e planejar antes de programar, para construir o que realmente é necessário.",
      },
      {
        when: "Dez 2023 – set 2024",
        title: "Desenvolvedor front-end na Servi",
        text: "A Servi é uma plataforma que conecta profissionais a clientes. Desenvolvi interfaces responsivas e componentes reutilizáveis com React, Next.js e TypeScript.",
        strength:
          "uma forma de trabalho organizada, com Scrum, branches e revisões de código, e boa comunicação com design e negócio. Depois a levei para as minhas equipes seguintes.",
      },
      {
        when: "Mar 2024 – ago 2024",
        title: "Operador de central de monitoramento",
        text: "Acompanhei alarmes e câmeras em tempo real e atendi emergências conforme o protocolo. Também detectei falhas, propus melhorias e resolvi incidentes antes que a equipe técnica precisasse intervir.",
        strength:
          "critério para priorizar sob pressão e comunicar um incidente com clareza, exatamente o que é preciso quando um sistema falha em produção.",
      },
      {
        when: "2026",
        title: "Control de Accesos, projeto final",
        text: "Fui o líder técnico de uma equipe de cinco pessoas durante 12 semanas. Propus o fluxo de trabalho, dividi as tarefas e revisei o código até chegar à versão 1.0.",
        strength:
          "liderança técnica e uma visão completa do produto, dos requisitos até uma versão no ar que continuo melhorando.",
      },
    ],
  },
  tech: {
    intro: "As que já usei nos meus projetos e no trabalho, para construir, testar e publicar.",
    groups: {
      backend: {
        title: "Backend",
        text: "Para criar APIs REST seguras, com suas regras de negócio e seus dados.",
      },
      frontend: {
        title: "Frontend",
        text: "Para montar interfaces claras e responsivas, conectadas a uma API.",
      },
      infrastructure: {
        title: "Infraestrutura",
        text: "Para que o que eu programo possa ser instalado, publicado e mantido.",
      },
      tools: {
        title: "Ferramentas",
        text: "Para testar o que faço e trabalhar em equipe, com Scrum e GitFlow.",
      },
    },
  },
  about: {
    paragraphs: [
      "Antes da informática, estudei Psicologia. Mudei de curso, mas ficou o costume de perguntar por quê: gosto de entender um problema a fundo antes de considerá-lo resolvido.",
      "Nas equipes, costumo acabar organizando o fluxo de trabalho e a arquitetura, e ajudando quem está aprendendo. O que aprendo em um lugar, procuro levar para o próximo.",
      "Agora quero levar tudo isso para uma equipe de trabalho, continuar crescendo em backend e ganhar experiência com a nuvem.",
    ],
    location: ["Localização", "Buenos Aires, Argentina"],
    languagesLabel: "Idiomas",
    languages: ["Espanhol nativo, ", "inglês C2", " e português B2"],
  },
  contact: {
    title: "Vamos conversar",
    text: "Tem uma ideia, um projeto em andamento ou uma equipe em que eu possa somar? Me conte e vemos o que podemos criar juntos.",
    email: "E-mail",
  },
  notFound: { title: "Esta página não existe", text: "Talvez o link tenha mudado." },
};

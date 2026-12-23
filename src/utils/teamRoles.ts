import type { TeamMember, TeamRoleGroup } from '../types/codoc';

export interface RoleGroupMeta {
  id: TeamRoleGroup;
  label: string;
  shortLabel: string;
  description: string;
  defaultRoleTitle: string;
  badgeClass: string;
  accentBarClass: string;
  ruleClass: string;
}

export const TEAM_ROLE_GROUPS: RoleGroupMeta[] = [
  {
    id: 'direccion',
    label: 'Dirección e Investigación Principal',
    shortLabel: 'Dirección',
    description: 'Dirección científica y coordinación general de proyectos del grupo CODOC.',
    defaultRoleTitle: 'Director · Investigador Responsable',
    badgeClass: 'bg-[#E8EFF7] text-[#0A2647]',
    accentBarClass: 'bg-[#0A2647]',
    ruleClass: 'border-t-[#0A2647]',
  },
  {
    id: 'investigadores',
    label: 'Investigadores Asociados',
    shortLabel: 'Investigadores',
    description: 'Académicos e investigadores asociados en estudios del discurso digital.',
    defaultRoleTitle: 'Investigador/a Asociado/a',
    badgeClass: 'bg-[#F8F3ED] text-[#634C34]',
    accentBarClass: 'bg-[#B4926B]',
    ruleClass: 'border-t-[#B4926B]',
  },
  {
    id: 'tecnico',
    label: 'Personal Técnico',
    shortLabel: 'Personal Técnico',
    description: 'Especialistas en sistematización de corpus, análisis pragmático-discursivo y apoyo a proyectos.',
    defaultRoleTitle: 'Personal Técnico',
    badgeClass: 'bg-[#E6F4F6] text-[#0B6079]',
    accentBarClass: 'bg-[#0B6079]',
    ruleClass: 'border-t-[#0B6079]',
  },
  {
    id: 'tesistas',
    label: 'Tesistas',
    shortLabel: 'Tesistas',
    description: 'Investigadores en formación de doctorado, magíster y pregrado desarrollando tesis asociadas.',
    defaultRoleTitle: 'Tesista de Magíster',
    badgeClass: 'bg-[#F1F6FB] text-[#006EB6]',
    accentBarClass: 'bg-[#006EB6]',
    ruleClass: 'border-t-[#006EB6]',
  },
  {
    id: 'ayudantes',
    label: 'Ayudantes y Colaboración Estudiantil',
    shortLabel: 'Ayudantes',
    description: 'Estudiantes colaboradores en anotación de concordancias, talleres y vinculación.',
    defaultRoleTitle: 'Ayudante de Investigación',
    badgeClass: 'bg-[#F5F4EF] text-[#17202E]',
    accentBarClass: 'bg-[#4B5768]',
    ruleClass: 'border-t-[#4B5768]',
  },
  {
    id: 'colaboradores',
    label: 'Colaboradores',
    shortLabel: 'Colaboradores',
    description: 'Especialistas y colaboradores externos en desarrollo tecnológico y apoyo al grupo CODOC.',
    defaultRoleTitle: 'Colaborador/a',
    badgeClass: 'bg-[#F3F4F6] text-[#1F2937]',
    accentBarClass: 'bg-[#1F5B8E]',
    ruleClass: 'border-t-[#1F5B8E]',
  },
];

const GROUP_MAP: Record<TeamRoleGroup, RoleGroupMeta> = TEAM_ROLE_GROUPS.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<TeamRoleGroup, RoleGroupMeta>
);

export function resolveMemberRoleGroup(
  member: Pick<TeamMember, 'roleTitle' | 'roleGroup'>
): TeamRoleGroup {
  if (member.roleGroup && GROUP_MAP[member.roleGroup]) {
    return member.roleGroup;
  }
  const role = (member.roleTitle || '').toLowerCase();
  if (/director|responsable|co-?investigador|jefe|coordinador/.test(role)) {
    return 'direccion';
  }
  if (/tesista|doctoral|doctorand|mag[ií]ster|pregrado|posgrado|postgrado/.test(role)) {
    return 'tesistas';
  }
  if (/t[eé]cnic/.test(role)) {
    return 'tecnico';
  }
  if (/ayudante|asistente|practicante|pasante|estudiantil/.test(role)) {
    return 'ayudantes';
  }
  if (/colaborador|desarrollador|ingenier|full\s*stack/.test(role)) {
    return 'colaboradores';
  }
  return 'investigadores';
}

export function getRoleGroupMeta(group: TeamRoleGroup): RoleGroupMeta {
  return GROUP_MAP[group];
}

export interface GroupedTeamSection {
  meta: RoleGroupMeta;
  members: TeamMember[];
}

export function groupTeamMembers(members: TeamMember[]): GroupedTeamSection[] {
  const activeSorted = [...members]
    .filter((m) => m.isActive !== false)
    .sort((a, b) => (a.displayOrder ?? 99) - (b.displayOrder ?? 99));

  return TEAM_ROLE_GROUPS.map((meta) => ({
    meta,
    members: activeSorted.filter((m) => resolveMemberRoleGroup(m) === meta.id),
  })).filter((section) => section.members.length > 0);
}

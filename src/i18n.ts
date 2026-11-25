// Texts of the panel, the status bar and the notification in English, German, Spanish and Korean (pure, no I/O).
// Values from git or the workspace (names, branches, paths) only go in as {placeholders}, as plain text.

export type Lang = 'en' | 'de' | 'es' | 'ko'
export const LANGS: readonly Lang[] = ['en', 'de', 'es', 'ko']
/** What the language setting may hold; anything else counts as auto */
export type LanguageSetting = 'auto' | Lang
export const LANGUAGE_SETTINGS: readonly LanguageSetting[] = ['auto', 'en', 'de', 'es', 'ko']
/** Names of the choices; the language names are never translated */
export const LANGUAGE_NAMES: Record<Lang, string> = { en: 'English', de: 'Deutsch', es: 'Español', ko: '한국어' }

/** One text, or a singular and a plural form chosen by the param `n` */
export type Text = string | { one: string; other: string }
type Entry = Record<Lang, Text>

const DICT = {
  // Panel
  'panel.loading': { en: 'Loading', de: 'Wird geladen', es: 'Cargando', ko: '불러오는 중' },
  'panel.rescan': { en: 'Rescan worktrees', de: 'Worktrees neu scannen', es: 'Volver a escanear worktrees', ko: '워크트리 다시 검사' },
  'panel.dirtyCount': {
    en: { one: '{n} worktree with uncommitted files', other: '{n} worktrees with uncommitted files' },
    de: { one: '{n} Worktree mit nicht committeten Dateien', other: '{n} Worktrees mit nicht committeten Dateien' },
    es: { one: '{n} worktree con archivos sin confirmar', other: '{n} worktrees con archivos sin confirmar' },
    ko: { one: '커밋 안 된 파일이 있는 워크트리 {n}개', other: '커밋 안 된 파일이 있는 워크트리 {n}개' }
  },
  'panel.allCommitted': { en: 'Everything is committed', de: 'Alles ist committet', es: 'Todo está confirmado', ko: '모두 커밋됨' },
  'panel.truncated': {
    en: 'Only the first {n} workspaces are checked.',
    de: 'Nur die ersten {n} Workspaces werden geprüft.',
    es: 'Solo se revisan los primeros {n} workspaces.',
    ko: '앞의 워크스페이스 {n}개만 검사합니다.'
  },
  'panel.current': { en: 'Current session', de: 'Aktuelle Session', es: 'Sesión actual', ko: '지금 세션' },
  'filter.all': { en: 'All {n}', de: 'Alle {n}', es: 'Todos {n}', ko: '전체 {n}' },
  'filter.changes': { en: 'Uncommitted {n}', de: 'Nicht committet {n}', es: 'Sin confirmar {n}', ko: '커밋 안 됨 {n}' },
  'filter.safe': { en: 'Can close {n}', de: 'Schließbar {n}', es: 'Se pueden cerrar {n}', ko: '닫아도 됨 {n}' },
  'search.label': { en: 'Search worktrees', de: 'Worktrees suchen', es: 'Buscar worktrees', ko: '워크트리 검색' },
  'search.placeholder': { en: 'Search project, worktree or branch', de: 'Projekt, Worktree oder Branch suchen', es: 'Buscar proyecto, worktree o branch', ko: '프로젝트, 워크트리, 브랜치 검색' },
  'group.by': { en: 'Group by', de: 'Gruppieren nach', es: 'Agrupar por', ko: '묶기' },
  'group.status': { en: 'status', de: 'Status', es: 'estado', ko: '상태' },
  'group.project': { en: 'project', de: 'Projekt', es: 'proyecto', ko: '프로젝트' },
  'group.noProject': { en: '(no project)', de: '(kein Projekt)', es: '(sin proyecto)', ko: '(프로젝트 없음)' },
  'group.dirty': { en: 'Uncommitted files', de: 'Nicht committete Dateien', es: 'Archivos sin confirmar', ko: '커밋 안 된 파일' },
  'group.keep': { en: 'Keep open', de: 'Offen lassen', es: 'Mantener abierto', ko: '열어 두기' },
  'group.check': { en: 'Check first', de: 'Erst prüfen', es: 'Revisar primero', ko: '먼저 확인' },
  'group.safe': { en: 'Can close', de: 'Schließbar', es: 'Se puede cerrar', ko: '닫아도 됨' },
  'group.main': { en: 'Main worktrees', de: 'Haupt-Worktrees', es: 'Worktrees principales', ko: '메인 워크트리' },
  'group.unknown': { en: 'Not checked', de: 'Nicht geprüft', es: 'Sin revisar', ko: '검사 못 함' },
  'empty.none.title': { en: 'No workspaces', de: 'Keine Workspaces', es: 'No hay workspaces', ko: '워크스페이스 없음' },
  'empty.none.text': { en: 'Add a workspace in Orca, then rescan.', de: 'Workspace in Orca hinzufügen, dann neu scannen.', es: 'Añade un workspace en Orca y vuelve a escanear.', ko: 'Orca에 워크스페이스를 추가한 뒤 다시 검사하세요.' },
  'empty.filter.title': { en: 'Nothing matches', de: 'Keine Treffer', es: 'Sin resultados', ko: '결과 없음' },
  'empty.filter.text': { en: 'No worktree fits the filter.', de: 'Kein Worktree passt zum Filter.', es: 'Ningún worktree coincide con el filtro.', ko: '조건에 맞는 워크트리가 없습니다.' },
  'hidden.hide': { en: 'Hide hidden worktrees', de: 'Ausgeblendete Worktrees verbergen', es: 'Ocultar worktrees ocultos', ko: '숨긴 워크트리 감추기' },
  'hidden.show': { en: 'Show hidden worktrees ({n})', de: 'Ausgeblendete Worktrees zeigen ({n})', es: 'Mostrar worktrees ocultos ({n})', ko: '숨긴 워크트리 보기 ({n})' },
  'panel.footer': {
    en: 'Unpushed and behind use the last known upstream. Nothing is fetched.',
    de: 'Ungepusht und zurück: Stand des zuletzt bekannten Upstreams. Es wird nichts gefetcht.',
    es: 'Sin push y por detrás: según el último upstream conocido. No se hace fetch.',
    ko: '푸시 안 됨과 뒤처짐은 마지막으로 받아 온 업스트림 기준입니다. fetch는 하지 않습니다.'
  },
  // Card
  'card.open': { en: 'Open', de: 'Öffnen', es: 'Abrir', ko: '열기' },
  'card.show': { en: 'Show', de: 'Einblenden', es: 'Mostrar', ko: '보이기' },
  'card.hide': { en: 'Hide', de: 'Ausblenden', es: 'Ocultar', ko: '숨기기' },
  'card.detached': { en: 'detached HEAD', de: 'Detached HEAD', es: 'HEAD separado', ko: 'detached HEAD' },
  'card.oldestChange': { en: 'oldest change', de: 'älteste Änderung', es: 'cambio más antiguo', ko: '가장 오래된 변경' },
  'card.commit': { en: 'commit', de: 'Commit', es: 'commit', ko: '커밋' },
  'card.active': { en: 'active', de: 'aktiv', es: 'activo', ko: '활동' },
  'card.files': { en: 'Files ({n})', de: 'Dateien ({n})', es: 'Archivos ({n})', ko: '파일 ({n})' },
  'card.details': { en: 'Details', de: 'Details', es: 'Detalles', ko: '자세히' },
  'card.unpushed': { en: 'Unpushed: {n}', de: 'Ungepusht: {n}', es: 'Sin push: {n}', ko: '푸시 안 됨: {n}' },
  'card.more': { en: '…and {n} more', de: '…und {n} weitere', es: '…y {n} más', ko: '…외 {n}개' },
  'card.staged': {
    en: { one: '{n} of the changed files staged', other: '{n} of the changed files staged' },
    de: { one: '{n} der geänderten Dateien gestaged', other: '{n} der geänderten Dateien gestaged' },
    es: { one: '{n} de los archivos cambiados en stage', other: '{n} de los archivos cambiados en stage' },
    ko: { one: '바뀐 파일 중 {n}개 스테이징됨', other: '바뀐 파일 중 {n}개 스테이징됨' }
  },
  'card.upstream': { en: 'upstream {name}', de: 'Upstream {name}', es: 'upstream {name}', ko: '업스트림 {name}' },
  'card.otherStash': {
    en: { one: '{n} stash entry on other branches', other: '{n} stash entries on other branches' },
    de: { one: '{n} Stash-Eintrag auf anderen Branches', other: '{n} Stash-Einträge auf anderen Branches' },
    es: { one: '{n} entrada de stash en otras branches', other: '{n} entradas de stash en otras branches' },
    ko: { one: '다른 브랜치의 스태시 {n}개', other: '다른 브랜치의 스태시 {n}개' }
  },
  'card.doNotCommit': { en: 'Do not commit', de: 'Nicht committen', es: 'No hacer commit', ko: '커밋 금지' },
  'card.notIgnored': { en: '{path} (not ignored)', de: '{path} (nicht ignoriert)', es: '{path} (no ignorado)', ko: '{path} (gitignore에 없음)' },
  'card.alreadyTracked': { en: '{path} (already tracked)', de: '{path} (schon versioniert)', es: '{path} (ya versionado)', ko: '{path} (이미 추적 중)' },
  'card.allMerged': { en: 'all commits are already in the base branch', de: 'alle Commits sind schon im Basis-Branch', es: 'todos los commits ya están en la branch base', ko: '커밋이 모두 기준 브랜치에 들어 있음' },
  // Chips
  'chip.changed': {
    en: { one: '{n} changed', other: '{n} changed' },
    de: { one: '{n} geändert', other: '{n} geändert' },
    es: { one: '{n} cambiado', other: '{n} cambiados' },
    ko: { one: '변경 {n}', other: '변경 {n}' }
  },
  'chip.conflicts': {
    en: { one: '{n} conflict', other: '{n} conflicts' },
    de: { one: '{n} Konflikt', other: '{n} Konflikte' },
    es: { one: '{n} conflicto', other: '{n} conflictos' },
    ko: { one: '충돌 {n}', other: '충돌 {n}' }
  },
  'chip.unpushed': { en: '{n} unpushed', de: '{n} ungepusht', es: '{n} sin push', ko: '푸시 안 됨 {n}' },
  'chip.agentWorking': { en: 'agent working', de: 'Agent arbeitet', es: 'agente trabajando', ko: '에이전트 작업 중' },
  'chip.agentWaits': { en: 'agent waits', de: 'Agent wartet', es: 'agente esperando', ko: '에이전트 대기' },
  'chip.operation': { en: '{op}', de: '{op} läuft', es: '{op} en curso', ko: '{op} 진행 중' },
  'chip.untracked': { en: '{n} untracked', de: '{n} nicht versioniert', es: '{n} sin seguimiento', ko: '추적 안 됨 {n}' },
  'chip.stash': { en: '{n} stash', de: '{n} Stash', es: '{n} stash', ko: '스태시 {n}' },
  'chip.merged': { en: 'merged', de: 'gemergt', es: 'fusionado', ko: '머지됨' },
  'chip.detached': { en: 'detached', de: 'Detached HEAD', es: 'HEAD separado', ko: 'detached HEAD' },
  'chip.upstreamGone': { en: 'upstream gone', de: 'Upstream fehlt', es: 'upstream eliminado', ko: '업스트림 삭제됨' },
  'chip.noUpstream': { en: 'no upstream', de: 'kein Upstream', es: 'sin upstream', ko: '업스트림 없음' },
  'chip.submodules': { en: 'submodules not checked', de: 'Submodule nicht geprüft', es: 'submódulos sin revisar', ko: '서브모듈 검사 안 함' },
  'chip.behind': { en: '{n} behind', de: '{n} zurück', es: '{n} por detrás', ko: '{n}개 뒤처짐' },
  'chip.agentUnknown': { en: 'agent unknown', de: 'Agent unbekannt', es: 'agente desconocido', ko: '에이전트 상태 모름' },
  'chip.sensitive': {
    en: { one: '{n} sensitive file', other: '{n} sensitive files' },
    de: { one: '{n} sensible Datei', other: '{n} sensible Dateien' },
    es: { one: '{n} archivo sensible', other: '{n} archivos sensibles' },
    ko: { one: '민감한 파일 {n}개', other: '민감한 파일 {n}개' }
  },
  'chip.secretInRepo': {
    en: { one: '{n} secret in repo', other: '{n} secrets in repo' },
    de: { one: '{n} Geheimnis im Repo', other: '{n} Geheimnisse im Repo' },
    es: { one: '{n} secreto en el repo', other: '{n} secretos en el repo' },
    ko: { one: '저장소에 시크릿 {n}개', other: '저장소에 시크릿 {n}개' }
  },
  'chip.junk': { en: 'junk files', de: 'Datenmüll', es: 'archivos basura', ko: '불필요한 파일' },
  'chip.clean': { en: 'clean', de: 'sauber', es: 'limpio', ko: '깨끗함' },
  // {ref} is "PR #12" (GitHub) or "MR !12" (GitLab)
  'chip.prOpen': { en: '{ref} open', de: '{ref} offen', es: '{ref} abierta', ko: '{ref} 열림' },
  'chip.prDraft': { en: '{ref} draft', de: '{ref} Entwurf', es: '{ref} borrador', ko: '{ref} 초안' },
  'chip.prMerged': { en: '{ref} merged', de: '{ref} gemergt', es: '{ref} fusionada', ko: '{ref} 머지됨' },
  'chip.prClosed': { en: '{ref} closed', de: '{ref} geschlossen', es: '{ref} cerrada', ko: '{ref} 닫힘' },
  // File states (git's two-letter code as a word)
  'file.new': { en: 'new', de: 'neu', es: 'nuevo', ko: '새 파일' },
  'file.conflict': { en: 'conflict', de: 'Konflikt', es: 'conflicto', ko: '충돌' },
  'file.edited': { en: 'edited', de: 'geändert', es: 'editado', ko: '수정' },
  'file.added': { en: 'added', de: 'hinzugefügt', es: 'añadido', ko: '추가' },
  'file.deleted': { en: 'deleted', de: 'gelöscht', es: 'eliminado', ko: '삭제' },
  'file.renamed': { en: 'renamed', de: 'umbenannt', es: 'renombrado', ko: '이름 바뀜' },
  'file.copied': { en: 'copied', de: 'kopiert', es: 'copiado', ko: '복사' },
  'file.typeChanged': { en: 'type changed', de: 'Typ geändert', es: 'tipo cambiado', ko: '종류 바뀜' },
  'file.staged': { en: '{what}, staged', de: '{what}, gestaged', es: '{what}, en stage', ko: '{what}, 스테이징됨' },
  'file.stagedAndOpen': { en: '{what}, staged + {open}', de: '{what}, gestaged + {open}', es: '{what}, en stage + {open}', ko: '{what}, 스테이징됨 + {open}' },
  // Settings
  'settings.title': { en: 'Settings', de: 'Einstellungen', es: 'Ajustes', ko: '설정' },
  'settings.description': {
    en: 'base branch, refresh, notifications, sensitive files, pull requests, language',
    de: 'Basis-Branch, Aktualisierung, Benachrichtigungen, sensible Dateien, Pull Requests, Sprache',
    es: 'branch base, actualización, avisos, archivos sensibles, pull requests, idioma',
    ko: '기준 브랜치, 새로 고침, 알림, 민감한 파일, 풀 리퀘스트, 언어'
  },
  'settings.base': { en: 'Base branch (empty = detect from origin/HEAD)', de: 'Basis-Branch (leer = aus origin/HEAD erkennen)', es: 'Branch base (vacío = detectar desde origin/HEAD)', ko: '기준 브랜치 (비우면 origin/HEAD에서 찾음)' },
  'settings.basePlaceholder': { en: 'e.g. origin/main', de: 'z. B. origin/main', es: 'p. ej. origin/main', ko: '예: origin/main' },
  'settings.interval': { en: 'Refresh while the panel is open', de: 'Aktualisieren, solange das Panel offen ist', es: 'Actualizar con el panel abierto', ko: '패널이 열려 있을 때 새로 고침' },
  'settings.every': {
    en: { one: 'every {n} second', other: 'every {n} seconds' },
    de: { one: 'alle {n} Sekunde', other: 'alle {n} Sekunden' },
    es: { one: 'cada {n} segundo', other: 'cada {n} segundos' },
    ko: { one: '{n}초마다', other: '{n}초마다' }
  },
  'settings.background': { en: 'Status bar refresh in the background', de: 'Statusleiste im Hintergrund aktualisieren', es: 'Actualizar la barra de estado en segundo plano', ko: '상태 표시줄 백그라운드 새로 고침' },
  'settings.backgroundOff': { en: 'off (events only)', de: 'aus (nur bei Ereignissen)', es: 'desactivado (solo con eventos)', ko: '끔 (이벤트 때만)' },
  'settings.notify': {
    en: 'Notify when an agent finishes and leaves open work',
    de: 'Benachrichtigen, wenn ein Agent fertig ist und offene Arbeit hinterlässt',
    es: 'Avisar cuando un agente termine y deje trabajo abierto',
    ko: '에이전트가 끝났는데 남은 일이 있으면 알림'
  },
  'settings.warnSensitive': {
    en: 'Warn about files that must not be committed (by name only)',
    de: 'Vor Dateien warnen, die nicht ins Repo gehören (nur nach dem Namen)',
    es: 'Avisar de archivos que no deben ir al repo (solo por el nombre)',
    ko: '커밋하면 안 되는 파일 경고 (파일 이름만 봄)'
  },
  'settings.showPullRequests': {
    en: 'Show pull and merge requests (asks gh or glab, uses the network)',
    de: 'Pull und Merge Requests anzeigen (fragt gh oder glab, nutzt das Netzwerk)',
    es: 'Mostrar pull y merge requests (consulta gh o glab, usa la red)',
    ko: '풀 리퀘스트와 머지 리퀘스트 표시 (gh 또는 glab에 물어봄, 네트워크 사용)'
  },
  'settings.language': { en: 'Language', de: 'Sprache', es: 'Idioma', ko: '언어' },
  'settings.languageAuto': { en: 'Automatic', de: 'Automatisch', es: 'Automático', ko: '자동' },
  // Status bar and notification (worker)
  'bar.unknownAll': { en: 'Sessions ?', de: 'Sessions ?', es: 'Sesiones ?', ko: '세션 ?' },
  'bar.open': { en: 'Sessions {n} open', de: 'Sessions {n} offen', es: 'Sesiones {n} abiertas', ko: '세션 {n}개 미커밋' },
  'bar.unchecked': { en: 'Sessions {n} unchecked', de: 'Sessions {n} ungeprüft', es: 'Sesiones {n} sin revisar', ko: '세션 {n}개 검사 못 함' },
  'bar.ok': { en: 'Sessions ok', de: 'Sessions ok', es: 'Sesiones ok', ko: '세션 정상' },
  'bar.tip.unknownAll': { en: 'Session Check: no worktree could be checked', de: 'Session Check: kein Worktree konnte geprüft werden', es: 'Session Check: no se pudo revisar ningún worktree', ko: 'Session Check: 검사할 수 있는 워크트리가 없습니다' },
  'bar.tip.listFailed': { en: 'Session Check: could not list the workspaces', de: 'Session Check: Workspaces konnten nicht gelesen werden', es: 'Session Check: no se pudieron listar los workspaces', ko: 'Session Check: 워크스페이스 목록을 읽지 못했습니다' },
  'bar.tip.open': { en: 'Uncommitted files: {names}', de: 'Nicht committete Dateien: {names}', es: 'Archivos sin confirmar: {names}', ko: '커밋 안 된 파일: {names}' },
  'bar.tip.more': { en: '+{n} more', de: '+{n} weitere', es: '+{n} más', ko: '외 {n}개' },
  'bar.tip.unchecked': {
    en: { one: 'Session Check: nothing uncommitted, {n} worktree could not be checked', other: 'Session Check: nothing uncommitted, {n} worktrees could not be checked' },
    de: { one: 'Session Check: nichts offen, {n} Worktree konnte nicht geprüft werden', other: 'Session Check: nichts offen, {n} Worktrees konnten nicht geprüft werden' },
    es: { one: 'Session Check: nada sin confirmar, no se pudo revisar {n} worktree', other: 'Session Check: nada sin confirmar, no se pudieron revisar {n} worktrees' },
    ko: { one: 'Session Check: 커밋 안 된 것 없음, 워크트리 {n}개는 검사 못 함', other: 'Session Check: 커밋 안 된 것 없음, 워크트리 {n}개는 검사 못 함' }
  },
  'bar.tip.ok': { en: 'Session Check: every worktree is committed', de: 'Session Check: alle Worktrees sind committet', es: 'Session Check: todos los worktrees están confirmados', ko: 'Session Check: 모든 워크트리가 커밋됨' },
  'notify.done': { en: '{label}: agent finished, {parts}', de: '{label}: Agent fertig, {parts}', es: '{label}: agente terminado, {parts}', ko: '{label}: 에이전트 끝남, {parts}' },
  'notify.uncommitted': {
    en: { one: '{n} file uncommitted', other: '{n} files uncommitted' },
    de: { one: '{n} Datei nicht committet', other: '{n} Dateien nicht committet' },
    es: { one: '{n} archivo sin confirmar', other: '{n} archivos sin confirmar' },
    ko: { one: '커밋 안 된 파일 {n}개', other: '커밋 안 된 파일 {n}개' }
  },
  'notify.untracked': {
    en: { one: '{n} new file', other: '{n} new files' },
    de: { one: '{n} neue Datei', other: '{n} neue Dateien' },
    es: { one: '{n} archivo nuevo', other: '{n} archivos nuevos' },
    ko: { one: '새 파일 {n}개', other: '새 파일 {n}개' }
  },
  'notify.unpushed': {
    en: { one: '{n} commit unpushed', other: '{n} commits unpushed' },
    de: { one: '{n} Commit ungepusht', other: '{n} Commits ungepusht' },
    es: { one: '{n} commit sin push', other: '{n} commits sin push' },
    ko: { one: '푸시 안 된 커밋 {n}개', other: '푸시 안 된 커밋 {n}개' }
  },
  'notify.sensitive': {
    en: { one: '{n} sensitive file', other: '{n} sensitive files' },
    de: { one: '{n} sensible Datei', other: '{n} sensible Dateien' },
    es: { one: '{n} archivo sensible', other: '{n} archivos sensibles' },
    ko: { one: '민감한 파일 {n}개', other: '민감한 파일 {n}개' }
  },
  'command.refreshed': {
    en: { one: '{n} worktree', other: '{n} worktrees' },
    de: { one: '{n} Worktree', other: '{n} Worktrees' },
    es: { one: '{n} worktree', other: '{n} worktrees' },
    ko: { one: '워크트리 {n}개', other: '워크트리 {n}개' }
  },
  // Errors and reasons that reach the panel (the worker sends the English text, it is the stable code)
  'err.folderWorkspace': { en: 'folder workspace, not checked', de: 'Ordner-Workspace, nicht geprüft', es: 'workspace de carpeta, sin revisar', ko: '폴더 워크스페이스라 검사 안 함' },
  'err.remoteWorkspace': { en: 'remote workspace, not checked', de: 'Remote-Workspace, nicht geprüft', es: 'workspace remoto, sin revisar', ko: '원격 워크스페이스라 검사 안 함' },
  'err.invalidPath': { en: 'invalid path', de: 'ungültiger Pfad', es: 'ruta no válida', ko: '잘못된 경로' },
  'err.notCheckedYet': { en: 'not checked yet', de: 'noch nicht geprüft', es: 'aún sin revisar', ko: '아직 검사 전' },
  'err.folderNotFound': { en: 'folder not found', de: 'Ordner nicht gefunden', es: 'carpeta no encontrada', ko: '폴더를 찾을 수 없음' },
  'err.unsafeConfig': { en: 'repository config not safe to read', de: 'Repository-Config nicht sicher lesbar', es: 'la config del repositorio no es segura de leer', ko: '저장소 설정을 안전하게 읽을 수 없음' },
  'err.partialClone': { en: 'partial clone, not checked', de: 'Partial Clone, nicht geprüft', es: 'partial clone, sin revisar', ko: 'partial clone이라 검사 안 함' },
  'err.statusFailed': { en: 'git status failed', de: 'git status fehlgeschlagen', es: 'git status falló', ko: 'git status 실패' },
  'err.notRepo': { en: 'not a git repository (or git refused it)', de: 'kein Git-Repository (oder Git hat es abgelehnt)', es: 'no es un repositorio git (o git lo rechazó)', ko: 'git 저장소가 아님 (또는 git이 거부함)' },
  'err.stashFailed': { en: 'git stash list failed', de: 'git stash list fehlgeschlagen', es: 'git stash list falló', ko: 'git stash list 실패' },
  'err.gitMissing': { en: 'git is not installed', de: 'Git ist nicht installiert', es: 'git no está instalado', ko: 'git이 설치되어 있지 않음' },
  'err.gitTimeout': { en: 'git timed out', de: 'Git hat zu lange gebraucht', es: 'git tardó demasiado', ko: 'git 응답 시간 초과' },
  'err.gitTooLarge': { en: 'git output too large', de: 'Git-Ausgabe zu groß', es: 'salida de git demasiado grande', ko: 'git 출력이 너무 큼' },
  'err.gitFailed': { en: 'git failed', de: 'Git fehlgeschlagen', es: 'git falló', ko: 'git 실패' },
  'err.listFailed': { en: 'Could not list the workspaces', de: 'Workspaces konnten nicht gelesen werden', es: 'No se pudieron listar los workspaces', ko: '워크스페이스 목록을 읽지 못했습니다' },
  'err.cannotHide': {
    en: 'This worktree still has open work and cannot be hidden',
    de: 'Dieser Worktree hat noch offene Arbeit und lässt sich nicht ausblenden',
    es: 'Este worktree aún tiene trabajo abierto y no se puede ocultar',
    ko: '남은 일이 있는 워크트리는 숨길 수 없습니다'
  },
  'err.unknownWorkspace': { en: 'Unknown workspace', de: 'Unbekannter Workspace', es: 'Workspace desconocido', ko: '알 수 없는 워크스페이스' },
  'err.invalidRequest': { en: 'Invalid request', de: 'Ungültige Anfrage', es: 'Solicitud no válida', ko: '잘못된 요청' },
  'err.openFailed': { en: 'Could not open the workspace', de: 'Workspace konnte nicht geöffnet werden', es: 'No se pudo abrir el workspace', ko: '워크스페이스를 열지 못했습니다' }
} satisfies Record<string, Entry>

export type MsgKey = keyof typeof DICT
export const MESSAGES: Readonly<Record<MsgKey, Entry>> = DICT
export type Params = Record<string, string | number>

const isLang = (v: unknown): v is Lang => v === 'en' || v === 'de' || v === 'es' || v === 'ko'

/** The setting as stored: an unknown value counts as auto */
export function languageSetting(value: unknown): LanguageSetting {
  return isLang(value) ? value : 'auto'
}

/** An explicit language wins; auto takes the language of the locale ("de-DE" -> de), anything else is English */
export function resolveLang(setting: unknown, uiLocale: unknown): Lang {
  if (isLang(setting)) return setting
  if (typeof uiLocale !== 'string') return 'en'
  const base = uiLocale.trim().split(/[-_]/)[0]?.toLowerCase()
  return isLang(base) ? base : 'en'
}

/** en, de and es: 1 is singular, everything else (0 too) plural */
function pick(text: Text, n: unknown): string {
  if (typeof text === 'string') return text
  return n === 1 ? text.one : text.other
}

/** The text in that language with {placeholders} filled in once as plain text; never throws */
export function tr(lang: Lang, key: MsgKey, params?: Params): string {
  const entry = (MESSAGES as Readonly<Record<string, Entry | undefined>>)[key]
  if (!entry) return String(key)
  const text = (isLang(lang) ? entry[lang] : undefined) ?? entry.en
  const raw = pick(text, params?.n)
  if (!params) return raw
  // One pass: a value that contains "{x}" is not filled in again
  return raw.replace(/\{(\w+)\}/g, (all, name: string) => (Object.prototype.hasOwnProperty.call(params, name) ? String(params[name]) : all))
}

// The English texts of errors are the codes the worker sends; this maps them back to their key
const ERROR_KEYS = new Map<string, MsgKey>(
  (Object.keys(DICT) as MsgKey[]).filter((k) => k.startsWith('err.')).map((k) => [DICT[k].en as string, k])
)

/** The key of a known error text from the worker, null for anything else */
export function errorKey(text: unknown): MsgKey | null {
  if (typeof text !== 'string') return null
  const exact = ERROR_KEYS.get(text)
  if (exact) return exact
  // A transport may put a prefix in front ("Error: ...")
  for (const [en, key] of ERROR_KEYS) if (text.endsWith(`: ${en}`)) return key
  return null
}

/** A known error in that language, anything else as it is */
export function errorText(lang: Lang, text: string): string {
  const key = errorKey(text)
  return key ? tr(lang, key) : text
}

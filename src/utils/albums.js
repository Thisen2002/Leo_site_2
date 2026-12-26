// A photo belongs to a project when its file name starts with "project-<id>__"
export const getProjectId = (path = '') => path.match(/^project-(.+?)__/)?.[1] || ''

export const albumPrefix = (projectId) => (projectId ? `project-${projectId}__` : '')

import nextra from 'nextra'

const withNextra = nextra({
  latex: true,
  search: {
    codeblocks: false
  },
  contentDirBasePath: '/docs'
})

const isGitHubPages = process.env.GITHUB_ACTIONS === 'true'
const repoName = 'avro_fe_nextjs_boilerplate'

export default withNextra({
  output: 'export',
  basePath: isGitHubPages ? `/${repoName}` : '',
  assetPrefix: isGitHubPages ? `/${repoName}/` : '',
  images: {
    unoptimized: true
  }
})

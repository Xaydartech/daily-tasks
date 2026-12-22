// One Next.js project makes both the website (hosted under /project-name/) and the files inside the Android app.
const repo = process.env.GITHUB_REPOSITORY || '', [owner = '', name = ''] = repo.split('/');
const root = name.toLowerCase() === `${owner.toLowerCase()}.github.io`;
export default {
  output: 'export',
  reactStrictMode: true,
  basePath: repo && !root && process.env.TARGET !== 'android' ? `/${name}` : '',
  env: {
    NEXT_PUBLIC_BUILD: process.env.GITHUB_RUN_NUMBER || '0',
    NEXT_PUBLIC_SITE: repo ? `https://${owner.toLowerCase()}.github.io/${root ? '' : name + '/'}` : '',
    NEXT_PUBLIC_APK: repo ? `https://github.com/${repo}/releases/latest/download/app.apk` : ''
  }
};

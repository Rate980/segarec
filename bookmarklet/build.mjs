import { build, context } from 'esbuild';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const entryPoints = [path.join(__dirname, 'src/main.ts')];
const outfile = path.join(__dirname, '../public/js/bookmarklet.js');

let commonBuildOptions = {
    entryPoints,
    outfile,
    bundle: true,
    target: 'es2020',
    platform: 'browser'
};

let mode = 'dev';
if (process.argv.length > 2) {
    mode = process.argv[2];
}

if (mode === 'dev') {
    // build for develop
    const ctx = await context({
        ...commonBuildOptions,
        minify: false,
        sourcemap: 'inline',
        plugins: [
            {
                name: 'on-end',
                setup(build) {
                    build.onEnd((result) => {
                        if (result.errors.length === 0) {
                            console.log('Build succeeded');
                        } else {
                            console.error('Build failed');
                        }
                    });
                }
            },
            {
                name: 'on-start',
                setup(build) {
                    build.onStart(() => {
                        console.log("================= Build Result ================");
                    });
                }
            }
        ]
    })
    await ctx.watch();
    while (true) {
        await new Promise((resolve) => setTimeout(resolve, 1000));
    }

} else if (mode === 'release') {
    // build for release
    build({
        ...commonBuildOptions,
        minify: true,
        sourcemap: false,
    })
}

const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

async function optimizeImages() {
    const imgDir = '/tmp/api-inventario-ti/docs/img';
    const files = fs.readdirSync(imgDir).filter(f => f.endsWith('.png'));

    for (const file of files) {
        const inputPath = path.join(imgDir, file);
        const outputPath = path.join(imgDir, file.replace('.png', '-opt.png'));

        await sharp(inputPath)
            .png({ quality: 85, compressionLevel: 9 })
            .toFile(outputPath);

        const origSize = fs.statSync(inputPath).size;
        const newSize = fs.statSync(outputPath).size;
        console.log(`${file}: ${(origSize/1024).toFixed(1)}KB -> ${(newSize/1024).toFixed(1)}KB (${((1-newSize/origSize)*100).toFixed(1)}% redução)`);

        fs.renameSync(outputPath, inputPath);
    }
    console.log('All images optimized');
}

optimizeImages().catch(console.error);
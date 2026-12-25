const projectViewer = document.getElementById('projectViewer');
const projectAssets = JSON.parse(document.getElementById('projectAssets').textContent);
const imageStage = document.querySelector('.project-image-stage');
const galleryImage = document.getElementById('projectViewerImage');
const thumbnails = document.getElementById('projectThumbnails');
const previousImage = document.getElementById('projectPrevious');
const nextImage = document.getElementById('projectNext');
const zoomIn = document.getElementById('projectZoomIn');
const zoomOut = document.getElementById('projectZoomOut');
const resetZoom = document.getElementById('projectZoomReset');
const drawingSection = document.getElementById('projectDrawings');
const projectDetails = document.getElementById('projectDetails');
const certificateDetails = document.getElementById('certificateDetails');
const closeButton = projectViewer.querySelector('.close-modal');
const documentView = document.getElementById('projectDocument');
const documentFrame = document.getElementById('projectDocumentFrame');
const documentBack = document.getElementById('projectDocumentBack');
const portfolioBack = document.getElementById('projectBack');
const zoomLevels = [1, 1.5, 2, 3, 4];

let currentImages = [];
let currentImage = 0;
let zoomIndex = 0;
let panX = 0;
let panY = 0;
let drag = null;
let swipeStart = null;
let returnFocus = null;
let returnScroll = 0;

function showProjectImage(index) {
    if (index < 0 || index >= currentImages.length) return;
    currentImage = index;
    const asset = currentImages[currentImage];
    galleryImage.src = asset.src;
    galleryImage.alt = asset.label;
    document.getElementById('projectOriginal').href = asset.src;
    document.getElementById('projectViewerCounter').textContent =
        `${currentImage + 1} / ${currentImages.length} · ${asset.label}`;
    previousImage.disabled = index === 0;
    nextImage.disabled = index === currentImages.length - 1;
    setProjectZoom(0);

    for (const [position, thumbnail] of Array.from(thumbnails.children).entries()) {
        if (position === index) thumbnail.setAttribute('aria-current', 'true');
        else thumbnail.removeAttribute('aria-current');
    }
    const strip = thumbnails.getBoundingClientRect();
    const selected = thumbnails.children[index].getBoundingClientRect();
    if (selected.left < strip.left || selected.right > strip.right) {
        thumbnails.scrollLeft += selected.left - strip.left - (strip.width - selected.width) / 2;
    }
}

function drawingLink(label, source, download) {
    const link = document.createElement('a');
    link.className = 'btn-resume';
    link.href = source;
    link.textContent = label;
    if (download) {
        link.download = '';
    } else {
        link.target = '_blank';
        link.rel = 'noopener';
    }
    return link;
}

function openViewer(trigger, title, isCertificate) {
    returnFocus = trigger;
    returnScroll = window.scrollY;
    document.getElementById('projectViewerTitle').textContent = title;
    closeButton.setAttribute('aria-label', isCertificate ? 'Close certificate' : 'Close project');
    projectDetails.hidden = isCertificate;
    certificateDetails.hidden = !isCertificate;
    projectViewer.showModal();
    (isCertificate ? certificateDetails : projectDetails).scrollTop = 0;
}

function openProject(card, trigger) {
    const project = projectAssets[card.dataset.project];
    document.getElementById('projectViewerDescription').replaceChildren(
        ...Array.from(card.querySelector('p').childNodes, node => node.cloneNode(true))
    );
    document.getElementById('projectViewerTools').textContent =
        Array.from(card.querySelectorAll('.tech-chip'), chip => chip.textContent).join(' · ');

    currentImages = project.images;
    document.getElementById('projectGallery').hidden = currentImages.length === 0;
    document.getElementById('projectNoAssets').hidden = currentImages.length > 0 || project.drawings.length > 0;
    thumbnails.replaceChildren(...currentImages.map((asset, index) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.setAttribute('aria-label', `Image ${index + 1}: ${asset.label}`);
        const image = document.createElement('img');
        image.src = asset.thumb;
        image.alt = '';
        image.loading = 'lazy';
        button.append(image);
        button.addEventListener('click', () => showProjectImage(index));
        return button;
    }));
    drawingSection.hidden = project.drawings.length === 0;
    drawingSection.querySelector('ul').replaceChildren(...project.drawings.map(drawing => {
        const row = document.createElement('li');
        const name = document.createElement('p');
        name.textContent = drawing.label;
        const view = drawingLink('View Drawing', drawing.src, false);
        const download = drawingLink('Download PDF', drawing.src, true);
        view.setAttribute('aria-label', `View Drawing: ${drawing.label}`);
        view.addEventListener('click', event => {
            if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            openDrawing(drawing);
        });
        download.setAttribute('aria-label', `Download PDF: ${drawing.label}`);
        row.append(name, view, download);
        return row;
    }));

    openViewer(trigger ?? card.querySelector('.project-mockup'), card.querySelector('h3').textContent, false);
    if (currentImages.length) showProjectImage(0);
}

document.getElementById('projects').addEventListener('click', event => {
    const card = event.target.closest('[data-project]');
    if (!card) return;
    const link = event.target.closest('a');
    if (!link && window.getSelection()?.toString()) return;
    event.preventDefault();
    openProject(card, link);
});

const certificates = document.getElementById('certifications');
const localPreview = location.protocol === 'file:' || ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
if (localPreview) {
    for (const card of certificates.querySelectorAll('[data-certificate]')) {
        const path = `portfolio_assets/certificates/${card.dataset.certificate}`;
        const preview = new Image();
        preview.alt = '';
        preview.onload = () => {
            card.querySelector('.cert-img-wrapper').prepend(preview);
            card.querySelector('.certificate-privacy').hidden = true;
            card.querySelector('button span').textContent = 'View certificate';
        };
        preview.src = `${path}-thumb.webp`;
    }
}

certificates.addEventListener('click', event => {
    const card = event.target.closest('.cert-item');
    if (!card) return;
    const info = card.querySelector('.cert-info').cloneNode(true);
    const headings = info.querySelectorAll('h3');
    const title = headings.length === 1 ? headings[0].textContent : 'Tally Certifications';
    if (headings.length === 1) headings[0].remove();
    const holder = document.createElement('h3');
    holder.textContent = document.querySelector('meta[name="author"]').content;
    info.prepend(holder);
    certificateDetails.replaceChildren(info);
    if (card.querySelector('.cert-img-wrapper img')) {
        const path = `portfolio_assets/certificates/${card.dataset.certificate}.jpeg`;
        const image = new Image();
        image.src = path;
        image.alt = `${headings[headings.length - 1].textContent} certificate`;
        const fullSize = drawingLink('Open full size', path, false);
        const download = drawingLink('Download certificate', path, true);
        const controls = document.createElement('div');
        controls.className = 'project-viewer-controls';
        controls.append(fullSize, download);
        certificateDetails.prepend(image, controls);
    }
    openViewer(card.querySelector('button'), title, true);
});

function openDrawing(drawing) {
    document.getElementById('projectDocumentTitle').textContent = drawing.label;
    document.getElementById('projectDocumentOpen').href = drawing.src;
    document.getElementById('projectDocumentDownload').href = drawing.src;
    documentFrame.src = drawing.src;
    documentFrame.title = `${drawing.label} PDF preview`;
    projectViewer.setAttribute('aria-labelledby', 'projectDocumentTitle');
    closeButton.setAttribute('aria-label', 'Close PDF preview');
    projectDetails.style.visibility = 'hidden';
    documentView.hidden = false;
    documentBack.focus();
}

function closeDrawing() {
    projectDetails.style.visibility = '';
    portfolioBack.focus({ preventScroll: true });
    documentView.hidden = true;
    projectViewer.setAttribute('aria-labelledby', 'projectViewerTitle');
    closeButton.setAttribute('aria-label', 'Close project');
}

function paintProjectImage() {
    const scale = zoomLevels[zoomIndex];
    const { clientWidth: width, clientHeight: height } = imageStage;
    const { naturalWidth, naturalHeight } = galleryImage;
    const fit = naturalWidth ? Math.min(width / naturalWidth, height / naturalHeight) : 0;
    const maxX = Math.max(0, (naturalWidth * fit * scale - width) / 2);
    const maxY = Math.max(0, (naturalHeight * fit * scale - height) / 2);
    panX = Math.max(-maxX, Math.min(maxX, panX));
    panY = Math.max(-maxY, Math.min(maxY, panY));
    galleryImage.style.transform = `translate(${panX}px, ${panY}px) scale(${scale})`;
}

function stopImageDrag() {
    if (!drag) return;
    const pointer = drag.pointer;
    drag = null;
    if (imageStage.hasPointerCapture(pointer)) imageStage.releasePointerCapture(pointer);
    imageStage.classList.remove('is-dragging');
}

function setProjectZoom(index) {
    stopImageDrag();
    zoomIndex = Math.max(0, Math.min(zoomLevels.length - 1, index));
    if (!zoomIndex) panX = panY = 0;
    imageStage.classList.toggle('is-zoomed', zoomIndex > 0);
    zoomIn.disabled = zoomIndex === zoomLevels.length - 1;
    zoomOut.disabled = resetZoom.disabled = zoomIndex === 0;
    paintProjectImage();
}

galleryImage.addEventListener('load', paintProjectImage);
new ResizeObserver(paintProjectImage).observe(imageStage);
imageStage.addEventListener('click', event => {
    if (!zoomIndex && event.target === galleryImage) setProjectZoom(1);
});
zoomIn.addEventListener('click', () => setProjectZoom(zoomIndex + 1));
zoomOut.addEventListener('click', () => setProjectZoom(zoomIndex - 1));
resetZoom.addEventListener('click', () => setProjectZoom(0));
previousImage.addEventListener('click', () => showProjectImage(currentImage - 1));
nextImage.addEventListener('click', () => showProjectImage(currentImage + 1));

document.addEventListener('keydown', event => {
    if (!projectViewer.open || !documentView.hidden || !currentImages.length ||
        event.ctrlKey || event.metaKey || event.altKey ||
        event.target.closest('input, textarea, select, [contenteditable]')) return;
    switch (event.key) {
        case 'ArrowLeft': showProjectImage(currentImage - 1); break;
        case 'ArrowRight': showProjectImage(currentImage + 1); break;
        case '+': setProjectZoom(zoomIndex + 1); break;
        case '-': setProjectZoom(zoomIndex - 1); break;
        case '0': setProjectZoom(0); break;
        default: return;
    }
    event.preventDefault();
});

imageStage.addEventListener('pointerdown', event => {
    if (!zoomIndex || event.button !== 0 || drag) return;
    drag = { pointer: event.pointerId, x: event.clientX - panX, y: event.clientY - panY };
    imageStage.classList.add('is-dragging');
    imageStage.setPointerCapture(event.pointerId);
});
imageStage.addEventListener('pointermove', event => {
    if (drag?.pointer !== event.pointerId) return;
    panX = event.clientX - drag.x;
    panY = event.clientY - drag.y;
    paintProjectImage();
});
for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    imageStage.addEventListener(type, event => {
        if (drag?.pointer === event.pointerId) stopImageDrag();
    });
}

imageStage.addEventListener('touchstart', event => {
    swipeStart = !zoomIndex && event.touches.length === 1 ? event.touches[0] : null;
}, { passive: true });

imageStage.addEventListener('touchend', event => {
    const start = swipeStart;
    swipeStart = null;
    if (!start || currentImages.length < 2 || imageStage.classList.contains('is-zoomed')) return;
    const end = event.changedTouches[0];
    const horizontal = end.clientX - start.clientX;
    const vertical = end.clientY - start.clientY;
    if (Math.abs(horizontal) > 50 && Math.abs(horizontal) > Math.abs(vertical) * 1.5) {
        showProjectImage(currentImage + (horizontal < 0 ? 1 : -1));
    }
}, { passive: true });

function closeActiveView() {
    if (!documentView.hidden) closeDrawing();
    else projectViewer.close();
}

portfolioBack.addEventListener('click', () => projectViewer.close());
documentBack.addEventListener('click', closeDrawing);
closeButton.addEventListener('click', closeActiveView);
projectViewer.addEventListener('cancel', event => {
    if (!documentView.hidden || zoomIndex) {
        event.preventDefault();
        if (!documentView.hidden) closeDrawing();
        else setProjectZoom(0);
    }
});
projectViewer.addEventListener('click', event => {
    if (event.target === projectViewer) closeActiveView();
});
projectViewer.addEventListener('close', () => {
    if (!documentView.hidden) closeDrawing();
    documentFrame.removeAttribute('src');
    setProjectZoom(0);
    swipeStart = null;
    galleryImage.removeAttribute('src');
    currentImages = [];
    thumbnails.replaceChildren();
    certificateDetails.replaceChildren();
    returnFocus?.focus({ preventScroll: true });
    window.scrollTo({ top: returnScroll, behavior: 'instant' });
    returnFocus = null;
});

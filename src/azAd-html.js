/*!
 * azAd HTML Template v1.0.0
 * https://github.com/behring5/azAd-html-template
 * Christoph Eckert <christoph@behring5.de>
 */

/////////////////////////////
// Media Setup

(function setupMedia() {
	if (mediaType !== 'image' && mediaType !== 'video') {
		azLog({ error: "mediaType must be 'image' or 'video', got: " + JSON.stringify(mediaType) });
		return;
	}

	if (typeof mediaSrc !== 'string' || mediaSrc.trim() === '') {
		azLog({ error: 'mediaSrc is missing — set it to the path of your image or video file' });
		return;
	}

	var isVideo = mediaType === 'video';
	var azAd = document.getElementById('azAd');

	azAd.style.backgroundColor = backgroundColor;
	azAd.classList.toggle('bordered', !!mediaBorder);

	if (adWidth && adHeight) {
		[document.documentElement, document.body].forEach(function (el) {
			el.style.width = adWidth + 'px';
			el.style.height = adHeight + 'px';
		});
	}

	var media = isVideo ? create('video', { id: 'video', class: 'azAd-media active', src: mediaSrc }) : create('img', { id: 'image', class: 'azAd-media active', src: mediaSrc, alt: '' });

	media.addEventListener('error', function () {
		azLog({ error: 'mediaSrc could not be loaded, check the path: ' + mediaSrc });
	});

	if (isVideo) {
		media.playsInline = true;
		media.loop = videoLoop;
		media.muted = videoAutoplay;
		media.autoplay = videoAutoplay;
	}

	if (mediaVerticalAlign === 'top' || mediaVerticalAlign === 'bottom') {
		media.style.objectPosition = mediaVerticalAlign;
	}

	azAd.appendChild(media);

	if (!isVideo) return;

	if (videoAutoplay) {
		media.play().catch(function () {});
	}

	// stop the video the moment a click-through is triggered (bubbles up from
	// the body or a clickElementIds element; clicks on the sound button never
	// reach here since they call stopPropagation)
	document.addEventListener('click', function () {
		media.pause();
	});

	if (videoProgressBar) {
		var progressBar = create('div', { class: 'azAd-progressbar' });
		var progressBarFill = create('div', { class: 'azAd-progressbar-fill' });
		progressBar.appendChild(progressBarFill);
		azAd.appendChild(progressBar);

		media.addEventListener('ended', function () {
			progressBar.remove();
		});

		// timeupdate only fires a few times per second, which looks choppy.
		// requestAnimationFrame updates the fill every frame for a smooth sweep.
		(function updateProgressBar() {
			if (media.duration) {
				progressBarFill.style.width = (media.currentTime / media.duration) * 100 + '%';
			}
			if (!media.ended) {
				requestAnimationFrame(updateProgressBar);
			}
		})();
	}

	if (videoSoundButton) {
		var soundButton = create('button', {
			type: 'button',
			class: 'azAd-soundbutton' + (media.muted ? '' : ' unmuted'),
			'aria-label': 'toggle sound',
		});
		azAd.appendChild(soundButton);

		soundButton.addEventListener('click', function (e) {
			e.stopPropagation();
			media.muted = !media.muted;
			soundButton.classList.toggle('unmuted', !media.muted);
		});

		media.addEventListener('ended', function () {
			soundButton.remove();
		});
	}

	var quartiles = [
		{ key: 'q0', fraction: 0 },
		{ key: 'q1', fraction: 0.25 },
		{ key: 'q2', fraction: 0.5 },
		{ key: 'q3', fraction: 0.75 },
		// looping videos never fire 'ended', so 'complete' is tracked here too
		{ key: 'complete', fraction: 0.999 },
	];
	var fired = {};
	var lastTime = 0;

	media.addEventListener('timeupdate', function () {
		// the video jumped back to the start: a loop happened
		if (media.currentTime < lastTime && vtrTrackEveryLoop) {
			fired = {};
		}
		lastTime = media.currentTime;

		if (!media.duration) return;
		quartiles.forEach(function (quartile) {
			if (!fired[quartile.key] && media.currentTime / media.duration >= quartile.fraction) {
				fired[quartile.key] = true;
				if (vtrPixels[quartile.key]) track(vtrPixels[quartile.key], quartile.key);
			}
		});
	});

	media.addEventListener('ended', function () {
		if (!fired.complete && vtrPixels.complete) {
			fired.complete = true;
			track(vtrPixels.complete, 'complete');
		}
	});
})();

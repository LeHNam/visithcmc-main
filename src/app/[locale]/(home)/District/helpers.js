export const districts = {
    "d-1": "Quận 1",
    "d-2": "Quận 2",
    "d-3": "Quận 3",
    "d-4": "Quận 4",
    "d-5": "Quận 5",
    "d-6": "Quận 6",
    "d-7": "Quận 7",
    "d-8": "Quận 8",
    "d-9": "Quận 9",
    "d-10": "Quận 10",
    "d-11": "Quận 11",
    "d-12": "Quận 12",
    "d-thuduc": "Quận Thủ Đức",
    "d-binhthanh": "Quận Bình Thạnh",
    "d-govap": "Quận Gò Vấp",
    "d-tanbinh": "Quận Tân Bình",
    "d-tanphu": "Quận Tân Phú",
    "d-binhtan": "Quận Bình Tân",
    "d-phunhuan": "Quận Phú Nhuận",
};

export const movePin = (path, target) => {
    const pin = target || document.getElementById("pin");
    const map = document.getElementById("root-map");

    // Get the bounding box of the path (SVG coordinate space)
    const { x, y, width, height } = path.getBBox();
    const extendOffsetY = parseFloat(path.getAttribute("data-offset-y")) || 0;
    const extendOffsetX = parseFloat(path.getAttribute("data-offset-x")) || 0;

    // Calculate the center of the path in SVG coordinates
    const centerX = x + width / 2 - extendOffsetX;
    const centerY = y + height / 2 - extendOffsetY;

    // Convert the center coordinates to the map's coordinate space
    const svg = path.ownerSVGElement;
    const point = svg.createSVGPoint();

    point.x = centerX;
    point.y = centerY;

    const mapPoint = point.matrixTransform(svg.getScreenCTM());

    // Get map element's position and size
    const mapRect = map.getBoundingClientRect();
    const mapLeft = mapRect.left;
    const mapTop = mapRect.top;
    const mapWidth = mapRect.width;
    const mapHeight = mapRect.height;

    // Calculate the pin position relative to the map element
    const pinLeft = ((mapPoint.x - mapLeft) / mapWidth) * 100;
    const pinTop = ((mapPoint.y - mapTop) / mapHeight) * 100;

    // Update pin style
    pin.style.display = "block";
    pin.style.left = `${pinLeft}%`;
    pin.style.top = `${pinTop}%`;

    if (!target) {
        pin.classList.add("tooltip-open");
        pin.setAttribute("data-tip", districts[path.id]);
        pin.style.color = "red";
        pin.style.zIndex = "10";
    }

    pin.style.display = "block";
};

export const addPinsToDistricts = () => {
    const rootMap = document.getElementById("root-map");
    const pin = document.getElementById("pin");

    if (!pin) return;

    Object.keys(districts).forEach((district) => {
        // Clone pin
        const newPin = pin.cloneNode(true);

        newPin.id = `pin-${district}`;
        newPin.setAttribute(
            "class",
            "absolute pointer-events-none pin clone-pin",
        );
        newPin.style.color = "white";
        newPin.style.zIndex = "0";

        // Add pin to district
        const path = document.getElementById(district);

        rootMap.appendChild(newPin);

        movePin(path, newPin);
    });
};

export const removePinsFromDistricts = () => {
    const rootMap = document.getElementById("root-map");

    const pins = document.querySelectorAll(".clone-pin");

    pins.forEach((pin) => {
        rootMap.removeChild(pin);
    });
};

export const centerPath = (path, duration = 400) => {
    const svg = path.ownerSVGElement;
    const bbox = path.getBBox();
    const viewBox = svg.viewBox.baseVal;

    const x = bbox.x + bbox.width / 2;
    const y = bbox.y + bbox.height / 2;

    const scale = path.getAttribute("data-scale") || 1;

    // Function to animate the viewBox center
    // eslint-disable-next-line no-shadow
    const animateViewBox = (targetX, targetY, duration) => {
        const startX = viewBox.x;
        const startY = viewBox.y;

        const deltaX = targetX - startX;
        const deltaY = targetY - startY;

        const startTime = performance.now();

        const animate = (currentTime) => {
            const elapsedTime = currentTime - startTime;
            const progress = Math.min(elapsedTime / duration, 1);

            viewBox.x = startX + deltaX * progress;
            viewBox.y = startY + deltaY * progress;

            svg.style.transform =
                targetX === 0 && targetY === 0 ? "scale(1)" : `scale(${scale})`;

            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };

        requestAnimationFrame(animate);
    };

    // Animate the viewBox to center on the path
    animateViewBox(x - viewBox.width / 2, y - viewBox.height / 2, duration);

    // Return a function to reset the viewBox
    return () => {
        animateViewBox(0, 0, duration);
    };
};

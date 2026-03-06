const algorithms = {
    bubbleSort: {
        title: "Bubble Sort",
        description: "Bubble Sort is the simplest sorting algorithm that works by repeatedly swapping the adjacent elements if they are in wrong order. This pass through the list is repeated until the list is sorted.",
        timeComplexity: "O(n²)",
        spaceComplexity: "O(1)",
        code: [
            "function bubbleSort(arr) {",
            "    let len = arr.length;",
            "    for (let i = 0; i < len; i++) {",
            "        for (let j = 0; j < len - i - 1; j++) {",
            "            if (arr[j] > arr[j + 1]) {",
            "                let temp = arr[j];",
            "                arr[j] = arr[j + 1];",
            "                arr[j + 1] = temp;",
            "            }",
            "        }",
            "    }",
            "    return arr;",
            "}"
        ],
        run: bubbleSortAnimation
    },
    selectionSort: {
        title: "Selection Sort",
        description: "Selection Sort sorts an array by repeatedly finding the minimum element (considering ascending order) from unsorted part and putting it at the beginning.",
        timeComplexity: "O(n²)",
        spaceComplexity: "O(1)",
        code: [
            "function selectionSort(arr) {",
            "    let n = arr.length;",
            "    for(let i = 0; i < n; i++) {",
            "        let min = i; // assumes min is i",
            "        for(let j = i+1; j < n; j++){",
            "            if(arr[j] < arr[min]) {",
            "                min=j; // found new min",
            "            }",
            "        }",
            "        if (min != i) {",
            "            let tmp = arr[i]; // swap",
            "            arr[i] = arr[min];",
            "            arr[min] = tmp;",
            "        }",
            "    }",
            "    return arr;",
            "}"
        ],
        run: selectionSortAnimation
    },
    insertionSort: {
        title: "Insertion Sort",
        description: "Insertion Sort builds the final sorted array one item at a time by comparisons. It iterates, consuming one input element per repetition, and growing a sorted output list.",
        timeComplexity: "O(n²)",
        spaceComplexity: "O(1)",
        code: [
            "function insertionSort(arr) {",
            "    for(let i = 1; i < arr.length; i++) {",
            "        let key = arr[i];",
            "        let j = i - 1;",
            "        while(j >= 0 && arr[j] > key) {",
            "            arr[j + 1] = arr[j];",
            "            j = j - 1;",
            "        }",
            "        arr[j + 1] = key;",
            "    }",
            "    return arr;",
            "}"
        ],
        run: insertionSortAnimation
    },
    mergeSort: {
        title: "Merge Sort",
        description: "Merge Sort is a Divide and Conquer algorithm. It divides the input array into two halves, calls itself for the two halves, and then merges the two sorted halves.",
        timeComplexity: "O(n log n)",
        spaceComplexity: "O(n)",
        code: [
            "function merge(arr, l, m, r) {",
            "    // Merge two subarrays",
            "    // Implementation hidden for space",
            "}",
            "function mergeSort(arr, l, r) {",
            "    if(l>=r) return;",
            "    let m = l + parseInt((r-l)/2);",
            "    mergeSort(arr, l, m);",
            "    mergeSort(arr, m+1, r);",
            "    merge(arr, l, m, r);",
            "}"
        ],
        run: mergeSortAnimation
    },
    quickSort: {
        title: "Quick Sort",
        description: "QuickSort is a Divide and Conquer algorithm. It picks an element as pivot and partitions the given array around the picked pivot.",
        timeComplexity: "O(n log n)",
        spaceComplexity: "O(log n)",
        code: [
            "function quickSort(arr, low, high) {",
            "    if (low < high) {",
            "        let pi = partition(arr, low, high);",
            "        quickSort(arr, low, pi - 1);",
            "        quickSort(arr, pi + 1, high);",
            "    }",
            "}",
            "// Partition logic hidden for space",
            "// It moves smaller items left of pivot"
        ],
        run: quickSortAnimation
    },
    heapSort: {
        title: "Heap Sort",
        description: "Heap sort is a comparison-based sorting technique based on Binary Heap data structure. It is similar to selection sort where we first find the minimum element and place the minimum element at the beginning.",
        timeComplexity: "O(n log n)",
        spaceComplexity: "O(1)",
        code: [
            "function heapSort(arr) {",
            "    let n = arr.length;",
            "    for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {",
            "        heapify(arr, n, i);",
            "    }",
            "    for (let i = n - 1; i > 0; i--) {",
            "        let temp = arr[0];",
            "        arr[0] = arr[i];",
            "        arr[i] = temp;",
            "        heapify(arr, i, 0);",
            "    }",
            "}",
            "function heapify(arr, n, i) {",
            "    let largest = i;",
            "    let l = 2 * i + 1;",
            "    let r = 2 * i + 2;",
            "    // Setup root as largest, and swap with children if needed.",
            "}"
        ],
        run: heapSortAnimation
    },
    bfs: {
        title: "Breadth First Search (BFS)",
        description: "BFS explores a graph layer by layer. It starts at a chosen node (root) and explores all its neighbors at the current depth before moving to nodes at the next depth level.",
        timeComplexity: "O(V + E)",
        spaceComplexity: "O(V)",
        type: "graph",
        code: [
            "function bfs(graph, start) {",
            "    let visited = new Set();",
            "    let queue = [start];",
            "    visited.add(start);",
            "",
            "    while (queue.length > 0) {",
            "        let node = queue.shift();",
            "        // Process node",
            "        for (let neighbor of graph[node]) {",
            "            if (!visited.has(neighbor)) {",
            "                visited.add(neighbor);",
            "                queue.push(neighbor);",
            "            }",
            "        }",
            "    }",
            "}"
        ],
        run: bfsAnimation
    },
    dfs: {
        title: "Depth First Search (DFS)",
        description: "DFS explores as far as possible along each branch before backtracking. It starts at the root and explores as far as possible along each branch before backtracking.",
        timeComplexity: "O(V + E)",
        spaceComplexity: "O(V)",
        type: "graph",
        code: [
            "function dfs(graph, node, visited) {",
            "    if (visited.has(node)) return;",
            "    visited.add(node);",
            "    // Process node",
            "",
            "    for (let neighbor of graph[node]) {",
            "        if (!visited.has(neighbor)) {",
            "            dfs(graph, neighbor, visited);",
            "        }",
            "    }",
            "}"
        ],
        run: dfsAnimation
    },
    dijkstra: {
        title: "Dijkstra's Algorithm",
        description: "Finds the shortest paths between nodes in a graph. It iteratively selects the unvisited node with the lowest distance, calculates the distance through it to each unvisited neighbor, and updates the neighbor's distance if smaller. The path utilizes edge weights.",
        timeComplexity: "O(V + E log V)",
        spaceComplexity: "O(V)",
        type: "graph",
        code: [
            "function dijkstra(graph, start) {",
            "    let dist = {};",
            "    for (let v in graph) dist[v] = Infinity;",
            "    dist[start] = 0;",
            "",
            "    // Priority queue to get min distance node",
            "    let pq = new PriorityQueue();",
            "    pq.enqueue(start, 0);",
            "",
            "    while (!pq.isEmpty()) {",
            "        let curr = pq.dequeue();",
            "        for (let neighbor of graph[curr]) {",
            "            let weight = getWeight(curr, neighbor);",
            "            let newDist = dist[curr] + weight;",
            "            if (newDist < dist[neighbor]) {",
            "                dist[neighbor] = newDist;",
            "                pq.enqueue(neighbor, newDist);",
            "            }",
            "        }",
            "    }",
            "}"
        ],
        run: dijkstraAnimation
    },
    astar: {
        title: "A* Search Algorithm",
        description: "A* is an informed search algorithm that aims to find a path to the given goal node having the smallest cost. It uses a heuristic function (Euclidean distance) to estimate the cost to reach the goal.",
        timeComplexity: "O(E)",
        spaceComplexity: "O(V)",
        type: "graph",
        code: [
            "function astar(graph, start, target) {",
            "    let gScore = {}, fScore = {};",
            "    for (let v in graph) {",
            "        gScore[v] = Infinity;",
            "        fScore[v] = Infinity;",
            "    }",
            "    gScore[start] = 0;",
            "    fScore[start] = heuristic(start, target);",
            "",
            "    let openSet = new PriorityQueue();",
            "    openSet.enqueue(start, fScore[start]);",
            "",
            "    while (!openSet.isEmpty()) {",
            "        let curr = openSet.dequeue();",
            "        if (curr === target) return reconstructPath();",
            "",
            "        for (let neighbor of graph[curr]) {",
            "            let tentative_gScore = gScore[curr] + getWeight(curr, neighbor);",
            "            if (tentative_gScore < gScore[neighbor]) {",
            "                gScore[neighbor] = tentative_gScore;",
            "                fScore[neighbor] = tentative_gScore + heuristic(neighbor, target);",
            "                openSet.enqueue(neighbor, fScore[neighbor]);",
            "            }",
            "        }",
            "    }",
            "}"
        ],
        run: astarAnimation
    },
    linearSearch: {
        title: "Linear Search",
        description: "Linear Search is a very simple search algorithm. In this type of search, a sequential search is made over all items one by one. Every item is checked and if a match is found then that particular item is returned, otherwise the search continues till the end of the data collection.",
        timeComplexity: "O(n)",
        spaceComplexity: "O(1)",
        code: [
            "function linearSearch(arr, x) {",
            "    for (let i = 0; i < arr.length; i++) {",
            "        if (arr[i] == x)",
            "            return i;",
            "    }",
            "    return -1;",
            "}"
        ],
        run: linearSearchAnimation
    },
    binarySearch: {
        title: "Binary Search",
        description: "Search a sorted array by repeatedly dividing the search interval in half. Begin with an interval covering the whole array. If the value of the search key is less than the item in the middle of the interval, narrow the interval to the lower half. Otherwise narrow it to the upper half.",
        timeComplexity: "O(log n)",
        spaceComplexity: "O(1)",
        code: [
            "function binarySearch(arr, x) {",
            "    let l = 0, r = arr.length - 1;",
            "    while (l <= r) {",
            "        let mid = Math.floor((l + r) / 2);",
            "        if (arr[mid] == x) return mid;",
            "        if (arr[mid] < x) l = mid + 1;",
            "        else r = mid - 1;",
            "    }",
            "    return -1;",
            "}"
        ],
        run: binarySearchAnimation
    },
    jumpSearch: {
        title: "Jump Search",
        description: "Jump Search works on sorted arrays. It seeks a target value by jumping ahead by fixed steps (usually \u221An) to find an interval that contains the value, then performs a linear search within that interval.",
        timeComplexity: "O(\u221An)",
        spaceComplexity: "O(1)",
        code: [
            "function jumpSearch(arr, x) {",
            "    let n = arr.length;",
            "    let step = Math.floor(Math.sqrt(n));",
            "    let prev = 0;",
            "    while (arr[Math.min(step, n) - 1] < x) {",
            "        prev = step;",
            "        step += Math.floor(Math.sqrt(n));",
            "        if (prev >= n) return -1;",
            "    }",
            "    while (prev < n && arr[prev] <= x) {",
            "        if (arr[prev] == x) return prev;",
            "        prev++;",
            "    }",
            "    return -1;",
            "}"
        ],
        run: jumpSearchAnimation
    },
    shellSort: {
        title: "Shell Sort",
        description: "ShellSort is mainly a variation of Insertion Sort. In insertion sort, we move elements only one position ahead. When an element has to be moved far ahead, many movements are involved. ShellSort overcomes this by sorting widely spaced elements.",
        timeComplexity: "O(n log n)",
        spaceComplexity: "O(1)",
        code: [
            "function shellSort(arr) {",
            "    let n = arr.length;",
            "    for (let gap = Math.floor(n/2); gap > 0; gap = Math.floor(gap/2)) {",
            "        for (let i = gap; i < n; i += 1) {",
            "            let temp = arr[i];",
            "            let j;",
            "            for (j = i; j >= gap && arr[j - gap] > temp; j -= gap) {",
            "                arr[j] = arr[j - gap];",
            "            }",
            "            arr[j] = temp;",
            "        }",
            "    }",
            "    return arr;",
            "}"
        ],
        run: shellSortAnimation
    },
    exponentialSearch: {
        title: "Exponential Search",
        description: "Exponential search works on sorted arrays. It involves two steps: 1. Find range where element is present. 2. Do Binary Search in above found range.",
        timeComplexity: "O(log n)",
        spaceComplexity: "O(1)",
        code: [
            "function exponentialSearch(arr, x) {",
            "    if (arr[0] == x) return 0;",
            "    let i = 1;",
            "    while (i < arr.length && arr[i] <= x) {",
            "        i = i * 2;",
            "    }",
            "    return binarySearch(arr, x, i/2, Math.min(i, arr.length - 1));",
            "}"
        ],
        run: exponentialSearchAnimation
    },
    prim: {
        title: "Prim's MST Algorithm",
        description: "Prim's algorithm is a greedy algorithm that finds a minimum spanning tree for a weighted undirected graph. This means it finds a subset of the edges that forms a tree that includes every vertex, where the total weight of all the edges in the tree is minimized.",
        timeComplexity: "O(V²)",
        spaceComplexity: "O(V)",
        type: "graph",
        code: [
            "function primMST(graph) {",
            "    let parent = []; // Array to store constructed MST",
            "    let key = []; // Key values used to pick min weight edge in cut",
            "    let mstSet = []; // To represent set of vertices not yet included in MST",
            "",
            "    for (let i = 0; i < V; i++) key[i] = Infinity, mstSet[i] = false;",
            "",
            "    key[0] = 0;",
            "    parent[0] = -1;",
            "",
            "    for (let count = 0; count < V - 1; count++) {",
            "        let u = minKey(key, mstSet);",
            "        mstSet[u] = true;",
            "        for (let v = 0; v < V; v++)",
            "            if (graph[u][v] && mstSet[v] == false && graph[u][v] < key[v])",
            "                parent[v] = u, key[v] = graph[u][v];",
            "    }",
            "}"
        ],
        run: primAnimation
    }
};

let currentAlgo = 'bubbleSort';
let arrayData = [];
let graphData = { nodes: [], edges: [], adjacency: {}, weights: {} };
let selectedNode = null;
let graphStartNode = 0;
let graphTargetNode = 1;
let isRunning = false;
let isPaused = false;
let isStepMode = false;
let stepResolve = null; // Function to resolve step promise
let shouldStop = false;
let comparisons = 0;
let swaps = 0;
let soundEnabled = false;

// Dragging State
let draggedNode = null;
let isDragging = false;
let dragStartX = 0;
let dragStartY = 0;

// Audio Context
let audioCtx = null;

const container = document.getElementById('visualizer-container');
const speedSlider = document.getElementById('speed');
const statusText = document.getElementById('status-text');
const compCountSpan = document.getElementById('comp-count');
const swapCountSpan = document.getElementById('swap-count');
const pauseBtn = document.getElementById('pause-btn');
const startBtn = document.getElementById('start-btn');
const stepBtn = document.getElementById('step-btn');
const generateBtn = document.getElementById('generate-btn');
const customInput = document.getElementById('custom-input');
const customBtn = document.getElementById('custom-btn');
const soundBtn = document.getElementById('sound-btn');
const codeContainer = document.getElementById('code-container');
const searchContainer = document.getElementById('search-container');
const searchInput = document.getElementById('search-input');
const dsVisualizer = document.getElementById('ds-visualizer');

// Initialize
function init() {
    setupEventListeners();
    updateUI(currentAlgo);
    // Explicitly call generate to ensure initial view is correct
    generateArray();
}

function parseCustomInput() {
    const val = customInput.value;
    if (!val) return;

    // If we're in graph mode but input is given, maybe switch to array? 
    // Or just ignore for now as graph input is complex.
    if (algorithms[currentAlgo].type === 'graph') {
        const count = parseInt(val.trim());
        if (!isNaN(count)) {
            if (count === 0) {
                // Clear graph completely
                graphData = { nodes: [], edges: [], adjacency: {}, weights: {} };
                graphStartNode = graphData.nodes.length > 0 ? graphData.nodes[0].id : null;
                renderGraph();
                resetStats();
                return;
            } else if (count >= 3 && count <= 15) {
                generateGraph(count);
                resetStats();
                return;
            }
        }
        alert("For graphs, enter number of nodes (3-15). Enter 0 to clear the canvas.");
        return;
    }

    const parts = val.split(',').map(s => parseInt(s.trim())).filter(n => !isNaN(n));
    if (parts.length > 0) {
        arrayData = parts.slice(0, 30); // limit to 30
        renderArray();
        resetStats();
    }
}


function setupEventListeners() {
    // Navigation
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', async (e) => {
            if (isRunning) {
                shouldStop = true;
                isPaused = false;
                if (stepResolve) stepResolve();
                // Wait for the running algorithm to cleanly stop before switching
                while (isRunning) {
                    await new Promise(r => setTimeout(r, 50));
                }
            }
            document.querySelectorAll('.nav-item').forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');
            let algoKey = item.getAttribute('data-algo');
            if (algoKey) {
                currentAlgo = algoKey;
                updateUI(algoKey);
                generateArray();
            }
        });
    });

    // Controls
    generateBtn.addEventListener('click', () => {
        if (!isRunning) generateArray();
    });

    startBtn.addEventListener('click', () => {
        if (!isRunning) {
            isStepMode = false;
            startAlgorithm();
        } else if (isPaused) {
            isPaused = false;
            updatePauseState();
            if (stepResolve) {
                stepResolve();
                stepResolve = null;
            }
        }
    });

    pauseBtn.addEventListener('click', () => {
        if (!isRunning) return;
        isPaused = !isPaused;
        updatePauseState();
        if (!isPaused && stepResolve) {
            stepResolve();
            stepResolve = null;
        }
    });

    stepBtn.addEventListener('click', () => {
        if (!isRunning) {
            isStepMode = true;
            isPaused = true; // Implicitly start in paused state for stepping
            startAlgorithm();
            // Need to wait slightly for start to hit first await
            setTimeout(() => {
                if (stepResolve) {
                    stepResolve();
                    stepResolve = null;
                }
            }, 100);
        } else {
            // If already running (paused or not), perform a step
            if (!isPaused) {
                isPaused = true;
                updatePauseState();
            }
            if (stepResolve) {
                stepResolve();
                stepResolve = null;
            }
        }
    });

    customBtn.addEventListener('click', parseCustomInput);

    soundBtn.addEventListener('click', () => {
        soundEnabled = !soundEnabled;
        soundBtn.innerHTML = soundEnabled ? '<i class="fa-solid fa-volume-high"></i>' : '<i class="fa-solid fa-volume-xmark"></i>';
        if (soundEnabled && !audioCtx) {
            audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        }
    });

    // Double click on container background creates a new node in graph mode
    container.addEventListener('dblclick', (e) => {
        if (isRunning || !algorithms[currentAlgo] || algorithms[currentAlgo].type !== 'graph') return;
        // Do not trigger if a node was clicked (nodes already stop propagation, but just in case)
        if (e.target.closest('.node')) return;

        const rect = container.getBoundingClientRect();
        const x = e.clientX - rect.left - 20; // center it on cursor
        const y = e.clientY - rect.top - 20;

        const newId = graphData.nodes.length > 0 ? Math.max(...graphData.nodes.map(n => n.id)) + 1 : 0;
        graphData.nodes.push({ id: newId, label: String(newId + 1), x, y });
        graphData.adjacency[newId] = [];
        resetStats();
        renderGraph();
    });

    // Delete node on Backspace or Delete
    document.addEventListener('keydown', (e) => {
        if (isRunning || !algorithms[currentAlgo] || algorithms[currentAlgo].type !== 'graph') return;
        if (e.target.tagName.toLowerCase() === 'input') return; // Don't trigger if typing

        if ((e.key === 'Backspace' || e.key === 'Delete') && selectedNode !== null) {
            e.preventDefault();

            // Remove from nodes list
            graphData.nodes = graphData.nodes.filter(n => n.id !== selectedNode);

            // Remove relevant edges and cleanup weights map
            graphData.edges = graphData.edges.filter(edge => edge[0] !== selectedNode && edge[1] !== selectedNode);
            for (let key in graphData.weights) {
                const parts = key.split('-').map(Number);
                if (parts.includes(selectedNode)) {
                    delete graphData.weights[key];
                }
            }

            // Remove from adjacency lists
            delete graphData.adjacency[selectedNode];
            for (let u in graphData.adjacency) {
                graphData.adjacency[u] = graphData.adjacency[u].filter(v => v !== selectedNode);
            }

            // Handle start node gracefully
            if (graphStartNode === selectedNode) {
                graphStartNode = graphData.nodes.length > 0 ? graphData.nodes[0].id : null;
            }

            selectedNode = null;
            resetStats();
            renderGraph();
        }
    });
}

function updatePauseState() {
    pauseBtn.innerHTML = isPaused ? '<i class="fa-solid fa-play"></i> Resume' : '<i class="fa-solid fa-pause"></i> Pause';
    statusText.innerText = isPaused ? "Paused" : "Running...";
}



function updateUI(key) {
    const algo = algorithms[key];
    document.getElementById('algo-title').innerText = algo.title;
    document.getElementById('algo-desc').innerText = algo.description;
    document.getElementById('time-complexity').innerText = algo.timeComplexity;
    document.getElementById('space-complexity').innerText = algo.spaceComplexity;

    renderCode(algo.code);

    // Update input placeholder based on algo type
    if (algo.type === 'graph') {
        customInput.placeholder = "Nodes (0 to clear)";
        customInput.value = "";
    } else {
        customInput.placeholder = "10, 5, 8...";
        customInput.value = "";
    }

    const statLabel1 = document.getElementById('stat-label-1');
    const statLabel2 = document.getElementById('stat-label-2');

    if (algo.type === 'graph') {
        if (key === 'bfs') {
            statLabel1.innerText = 'Visited:';
            statLabel2.innerText = 'Queue:';
        } else if (key === 'dfs') {
            statLabel1.innerText = 'Visited:';
            statLabel2.innerText = 'Depth:';
        } else if (key === 'dijkstra') {
            statLabel1.innerText = 'Visited:';
            statLabel2.innerText = 'Updated:';
        } else if (key === 'prim') {
            statLabel1.innerText = 'Visited:';
            statLabel2.innerText = 'Edges:';
        } else {
            statLabel1.innerText = 'Nodes:';
            statLabel2.innerText = 'Edges:';
        }
    } else {
        statLabel1.innerText = 'Comp:';
        statLabel2.innerText = 'Swap:';
    }

    const statItem2 = document.getElementById('stat-item-2');
    if (['linearSearch', 'binarySearch', 'jumpSearch', 'exponentialSearch'].includes(key)) {
        searchContainer.style.display = 'flex';
        if (statItem2) statItem2.style.display = 'none';
    } else {
        searchContainer.style.display = 'none';
        searchInput.value = '';
        if (statItem2) statItem2.style.display = '';
    }

    resetStats();
}

function renderCode(lines) {
    codeContainer.innerHTML = '';
    lines.forEach((line, idx) => {
        const div = document.createElement('div');
        div.className = 'code-line';
        div.id = `line-${idx}`;
        div.innerText = line;
        codeContainer.appendChild(div);
    });
}

function highlightLine(lineIdx) {
    // Clear all highting
    const active = codeContainer.querySelectorAll('.active');
    active.forEach(el => el.classList.remove('active'));

    if (lineIdx !== null && lineIdx !== undefined) {
        const line = document.getElementById(`line-${lineIdx}`);
        if (line) {
            line.classList.add('active');

            // Manual smooth scroll to avoid whole-page shaking
            const containerHeight = codeContainer.clientHeight;
            const lineTop = line.offsetTop;
            const lineHeight = line.clientHeight;

            // Calculate target scroll position to center the line
            const scrollTarget = lineTop - (containerHeight / 2) + (lineHeight / 2);

            codeContainer.scrollTo({
                top: scrollTarget,
                behavior: 'smooth'
            });
        }
    }
}

function updateDSVisualizer(items, labelText, type) {
    if (!dsVisualizer) return;
    dsVisualizer.style.display = 'flex';
    dsVisualizer.style.visibility = 'visible';

    let html = `<div class="ds-label">${labelText}</div>`;

    items.forEach((item, idx) => {
        let className = 'ds-item push';
        let val;
        if (type === 'pq') {
            val = `${getNode(item.node) ? ((getNode(item.node) || {}).label || item.node) : item.node}: ${item.dist}`;
        } else if (type === 'queue' || type === 'stack') {
            val = getNode(item) ? ((getNode(item) || {}).label || item) : item;
        } else if (type === 'info') {
            val = `<span style="opacity:0.6;font-size:0.85em;margin-right:2px;">${item.label}:</span> ${item.value}`;
            className = 'ds-item'; // Disable pop animation for info elements
        } else {
            val = item;
        }
        html += `<div class="${className}" style="animation-delay: ${idx * 0.05}s">${val}</div>`;
    });

    if (items.length === 0) {
        html += `<div style="color:var(--text-dim); font-size: 0.9em; font-style: italic;">(Empty)</div>`;
    }

    dsVisualizer.innerHTML = html;
}

function logAction(msg) { }

function playNote(rawFreq) {
    if (!soundEnabled || !audioCtx) return;

    let val = (rawFreq - 200) / 2;
    if (val < 0) val = 0; if (val > 100) val = 100;

    // Pentatonic scale spanning nicely
    const freqs = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25, 587.33, 659.25, 783.99, 880.00, 1046.50];
    let idx = Math.floor((val / 100) * freqs.length);
    if (idx >= freqs.length) idx = freqs.length - 1;
    let freq = freqs[idx] || 440;
    if (rawFreq >= 600 && rawFreq <= 610) freq = 1046.50; // High pluck on swap or special visit

    const osc = audioCtx.createOscillator();
    const osc2 = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

    // sub-harmonic layer
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq / 2, audioCtx.currentTime);

    osc.connect(gain);
    osc2.connect(gain);
    gain.connect(audioCtx.destination);

    gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.15);

    osc.start();
    osc2.start();
    osc.stop(audioCtx.currentTime + 0.15);
    osc2.stop(audioCtx.currentTime + 0.15);
}

function resetStats() {
    comparisons = 0;
    swaps = 0;
    compCountSpan.innerText = '0';
    swapCountSpan.innerText = '0';
    statusText.innerText = "Ready to start...";
    highlightLine(null);
    if (dsVisualizer) {
        dsVisualizer.style.display = 'flex';
        dsVisualizer.style.visibility = 'hidden';
        dsVisualizer.innerHTML = '';
    }
}

function updateStats() {
    compCountSpan.innerText = comparisons;
    swapCountSpan.innerText = swaps;
}

function generateArray(size = 30) {
    container.innerHTML = '';
    arrayData = [];
    resetStats();

    // Check if graph algo
    if (algorithms[currentAlgo].type === 'graph') {
        container.classList.add('graph-mode');
        // Small timeout to allow layout to settle if switching modes
        setTimeout(generateGraph, 0);
        return;
    }

    container.classList.remove('graph-mode');
    if (['binarySearch', 'jumpSearch', 'exponentialSearch'].includes(currentAlgo)) {
        for (let i = 0; i < size; i++) {
            arrayData.push(i + 1);
        }
    } else {
        for (let i = 0; i < size; i++) {
            arrayData.push(Math.floor(Math.random() * 100) + 1);
        }
    }

    renderArray();
}

function generateGraph(size = 8) {
    container.innerHTML = '';

    // Ensure styles are applied
    requestAnimationFrame(() => {
        const width = container.clientWidth || 800; // Fallback
        const height = container.clientHeight || 400;
        const nodeCount = size;
        const nodes = [];

        // Generate Nodes in a clean elliptical/circular layout to prevent shuffled look
        const radiusX = Math.max(100, (width - 140) / 2);
        const radiusY = Math.max(100, (height - 160) / 2);
        const centerX = width / 2;
        const centerY = (height - 40) / 2;

        for (let i = 0; i < nodeCount; i++) {
            let angle = (i / nodeCount) * 2 * Math.PI - Math.PI / 2; // Starting from Top
            let x = centerX + radiusX * Math.cos(angle) - 20; // -20 to offset 40px width
            let y = centerY + radiusY * Math.sin(angle) - 20;
            nodes.push({ id: i, label: String(i + 1), x, y });
        }

        // Adjacency & Edges
        const adjacency = {};
        const edges = [];
        const weights = {};
        for (let i = 0; i < nodeCount; i++) adjacency[i] = [];

        // Create tree backbone to ensure connectivity
        // Using a simple strategy: connect node i to a random node < i
        for (let i = 1; i < nodeCount; i++) {
            let target = Math.floor(Math.random() * i);
            if (!adjacency[i]) adjacency[i] = [];
            if (!adjacency[target]) adjacency[target] = [];

            adjacency[i].push(target);
            adjacency[target].push(i);
            edges.push([i, target]);
            weights[`${Math.min(i, target)}-${Math.max(i, target)}`] = Math.floor(Math.random() * 20) + 1;
        }

        // Add loops (random extra edges)
        for (let i = 0; i < nodeCount; i++) {
            if (Math.random() > 0.6) {
                let target = Math.floor(Math.random() * nodeCount);
                if (target !== i && !adjacency[i].includes(target)) {
                    adjacency[i].push(target);
                    adjacency[target].push(i);
                    edges.push([i, target]);
                    weights[`${Math.min(i, target)}-${Math.max(i, target)}`] = Math.floor(Math.random() * 20) + 1;
                }
            }
        }

        graphData = { nodes, edges, adjacency, weights };
        graphStartNode = graphData.nodes.length > 0 ? graphData.nodes[0].id : null; // Reset start node to 0
        graphTargetNode = graphData.nodes.length > 1 ? graphData.nodes[graphData.nodes.length - 1].id : null;
        renderGraph();
    });
}

function renderGraph() {
    container.innerHTML = '';

    // Create SVG layer for edges
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.classList.add('graph-svg');
    svg.setAttribute('width', '100%');
    svg.setAttribute('height', '100%');

    graphData.edges.forEach((edge, idx) => {
        const u = getNode(edge[0]);
        const v = getNode(edge[1]);

        if (!u || !v) return;
        const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
        line.setAttribute('x1', u.x + 20); // +20 for center (width/2)
        line.setAttribute('y1', u.y + 20);
        line.setAttribute('x2', v.x + 20);
        line.setAttribute('y2', v.y + 20);
        const edgeIdKey = `${Math.min(edge[0], edge[1])}-${Math.max(edge[0], edge[1])}`;
        line.id = `edge-${edgeIdKey}`;
        svg.appendChild(line);

        // Add Weight Text conditionally
        if (currentAlgo === 'dijkstra' || currentAlgo === 'prim' || currentAlgo === 'astar') {
            const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
            text.setAttribute('x', (u.x + v.x) / 2 + 20);
            text.setAttribute('y', (u.y + v.y) / 2 + 20);
            text.setAttribute('fill', '#fcd34d');
            text.setAttribute('font-size', '16px');
            text.setAttribute('font-weight', 'bold');
            text.setAttribute('paint-order', 'stroke');
            text.setAttribute('stroke', '#1e1e2e');
            text.setAttribute('stroke-width', '4px');
            text.setAttribute('text-anchor', 'middle');
            text.setAttribute('dominant-baseline', 'central');
            text.style.cursor = 'pointer';
            text.style.pointerEvents = 'all';
            text.textContent = graphData.weights[edgeIdKey] || '';

            // Tooltip
            const title = document.createElementNS("http://www.w3.org/2000/svg", "title");
            title.textContent = "Click to edit weight";
            text.appendChild(title);

            text.addEventListener('click', (e) => {
                if (isRunning) return;
                e.stopPropagation();

                const newWeight = prompt("Enter new weight for this edge:", graphData.weights[edgeIdKey]);
                if (newWeight !== null && newWeight.trim() !== '') {
                    const parsed = parseInt(newWeight.trim());
                    if (!isNaN(parsed)) {
                        graphData.weights[edgeIdKey] = parsed;
                        resetStats();
                        renderGraph();
                    } else {
                        alert("Please enter a valid number for weight.");
                    }
                }
            });

            svg.appendChild(text);
        }
    });

    container.appendChild(svg);

    // Create Nodes
    graphData.nodes.forEach(node => {
        const div = document.createElement('div');
        div.className = 'node';
        div.id = `node-${node.id}`;
        div.style.left = `${node.x}px`;
        div.style.top = `${node.y}px`;
        div.innerText = node.label || node.id;

        // Edit Node Label on Double Click
        div.addEventListener('dblclick', (e) => {
            if (isRunning) return;
            e.stopPropagation();
            const newLbl = prompt("Enter new node value:", node.label || node.id);
            if (newLbl !== null && newLbl.trim() !== '') {
                node.label = newLbl.trim();
                resetStats();
                renderGraph();
            }
        });

        // Editing Logic (Click)
        div.addEventListener('mousedown', (e) => {
            if (isRunning || e.button !== 0) return; // Only drag on left click
            draggedNode = node.id;
            dragStartX = e.clientX;
            dragStartY = e.clientY;
            container.style.cursor = 'grabbing';
            e.stopPropagation();
        });

        div.addEventListener('click', (e) => {
            if (isRunning || isDragging) return;
            e.stopPropagation();

            resetStats(); // Clear lingering visualization states when user starts editing

            if (selectedNode === null) {
                // Select first node
                selectedNode = node.id;
                div.classList.add('selected-edit');
            } else if (selectedNode === node.id) {
                // Deselect
                selectedNode = null;
                div.classList.remove('selected-edit');
            } else {
                // Toggle Edge between selectedNode and clicked node
                toggleEdge(selectedNode, node.id);
                // Clear selection
                const prev = document.getElementById(`node-${selectedNode}`);
                if (prev) prev.classList.remove('selected-edit');
                selectedNode = null;
            }
        });

        // Right Click to Set Start Node, Shift+Right Click to set Target Node
        div.addEventListener('contextmenu', (e) => {
            if (isRunning) return;
            e.preventDefault(); // Prevent standard browser menu
            e.stopPropagation();

            resetStats(); // Clear any existing visualization to prep for a new run

            if (e.shiftKey && currentAlgo === 'astar') {
                // Set target node
                document.querySelectorAll('.node.target-node').forEach(el => el.classList.remove('target-node'));
                graphTargetNode = node.id;
                div.classList.add('target-node');
                logAction(`Set target node to ${node.label || node.id}`);
            } else {
                // Remove previous start node style
                document.querySelectorAll('.node.start-node').forEach(el => el.classList.remove('start-node'));
                // Set new
                graphStartNode = node.id;
                div.classList.add('start-node');
                logAction(`Set starting node to ${node.label || node.id}`);
            }
        });

        if (node.id === graphStartNode) {
            div.classList.add('start-node');
        }
        if (node.id === graphTargetNode && currentAlgo === 'astar') {
            div.classList.add('target-node');
        }

        container.appendChild(div);
    });
}

function toggleEdge(u, v) {
    if (!graphData.adjacency[u]) graphData.adjacency[u] = [];
    if (!graphData.adjacency[v]) graphData.adjacency[v] = [];

    const adjU = graphData.adjacency[u];
    const adjV = graphData.adjacency[v];

    // Check if edge exists
    const exists = adjU.includes(v);
    const edgeIdKey = `${Math.min(u, v)}-${Math.max(u, v)}`;

    if (exists) {
        // Remove
        graphData.adjacency[u] = adjU.filter(n => n !== v);
        graphData.adjacency[v] = adjV.filter(n => n !== u);
        graphData.edges = graphData.edges.filter(e =>
            !((e[0] === u && e[1] === v) || (e[0] === v && e[1] === u))
        );
        delete graphData.weights[edgeIdKey];
    } else {
        // Add
        graphData.adjacency[u].push(v);
        graphData.adjacency[v].push(u);
        graphData.edges.push([u, v]);
        graphData.weights[edgeIdKey] = Math.floor(Math.random() * 20) + 1;
    }

    // Explicitly null selection on toggle so layout recalculations don't bug out visual flow
    selectedNode = null;
    renderGraph();
}

function renderArray() {
    container.innerHTML = '';
    const maxVal = Math.max(...arrayData, 100);

    arrayData.forEach((val, idx) => {
        const bar = document.createElement('div');
        bar.classList.add('bar');

        const height = (val / maxVal) * 230;

        bar.style.height = `${Math.max(height, 5)}px`;
        bar.style.width = `20px`;
        bar.style.margin = `0 2px`;
        bar.title = val;
        bar.dataset.value = val;

        container.appendChild(bar);
    });
}

function getSpeed() {
    let val = parseInt(speedSlider.value);
    return 500 - (val * 4);
}

async function controlFlow() {
    // If paused, wait for step or resume
    if (isPaused) {
        await new Promise(resolve => {
            stepResolve = resolve;
        });
    } else {
        // Normal sleep
        await new Promise(resolve => setTimeout(resolve, getSpeed()));
    }

    if (shouldStop) {
        return Promise.reject("Stopped");
    }
}

async function startAlgorithm() {
    // If graph mode, we don't need arrayData
    if (algorithms[currentAlgo].type !== 'graph' && arrayData.length === 0) return;

    isRunning = true;
    shouldStop = false;
    // Always reset visual state before starting a fresh run
    resetStats();
    if (algorithms[currentAlgo].type === 'graph') {
        renderGraph();
    } else {
        renderArray();
    }

    setControlsState(true);
    statusText.innerText = isPaused ? "Paused" : "Running...";

    // Start Audio Context if needed
    if (soundEnabled && !audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }

    try {
        await algorithms[currentAlgo].run();
        statusText.innerText = "Completed!";
        highlightLine(null);
        await playCompletionAnimation();
    } catch (error) {
        if (error === "Stopped") {
            statusText.innerText = "Stopped";
        } else {
            console.error(error);
            statusText.innerText = "Error";
        }
    } finally {
        isRunning = false;
        isPaused = false;
        stepResolve = null;
        updatePauseState();
        setControlsState(false);
    }
}

async function playCompletionAnimation() {
    // If it's an array search, do not sweep the whole array green, 
    // as it's misleading (only the found element should be highlighted).
    if (currentAlgo.toLowerCase().includes('search') && algorithms[currentAlgo].type !== 'graph') {
        return;
    }

    if (algorithms[currentAlgo].type === 'graph') {
        // Pulse all nodes in a staggered way for graphs
        const nodes = document.querySelectorAll('.node');
        for (let i = 0; i < nodes.length; i++) {
            nodes[i].style.transform = 'scale(1.2) translate(-50%, -50%)';
            // Use a temporary pulse shadow without destroying the background colors left by the algorithm
            let originalShadow = nodes[i].style.boxShadow;
            nodes[i].style.boxShadow = '0 0 20px 5px rgba(255, 255, 255, 0.5)';
            if (soundEnabled) playNote(400 + (i * 10));
            await new Promise(r => setTimeout(r, 60));
            nodes[i].style.transform = '';
            nodes[i].style.boxShadow = originalShadow;
        }
    } else {
        // Smooth sweeping wave across arrays
        const bars = container.querySelectorAll('.bar');
        for (let i = 0; i < bars.length; i++) {
            bars[i].style.background = 'var(--success)';
            bars[i].style.transform = 'scaleY(1.05)';
            bars[i].style.boxShadow = '0 0 15px var(--success)';

            // Musical sweep
            let val = parseInt(bars[i].dataset.value) || Math.random() * 100;
            if (soundEnabled) playNote(val * 4);

            await new Promise(r => setTimeout(r, 20));
            bars[i].style.transform = '';
        }
    }
}

function setControlsState(running) {
    startBtn.disabled = running;
    generateBtn.disabled = running;
    customBtn.disabled = running;
    customInput.disabled = running;

    pauseBtn.disabled = !running;
    stepBtn.disabled = !running;
}

// ------ Algorithms ------

async function bubbleSortAnimation() {
    const bars = document.getElementsByClassName('bar');
    let len = bars.length;

    highlightLine(0);
    logAction("Starting Bubble Sort");

    for (let i = 0; i < len; i++) {
        highlightLine(2);
        for (let j = 0; j < len - i - 1; j++) {
            highlightLine(3);

            bars[j].style.backgroundColor = '#f59e0b';
            bars[j + 1].style.backgroundColor = '#f59e0b';

            // Highlight compare code
            highlightLine(4);
            comparisons++;
            updateStats();

            let val1 = parseInt(bars[j].dataset.value);
            let val2 = parseInt(bars[j + 1].dataset.value);

            logAction(`Comparing ${val1} & ${val2}`);
            updateDSVisualizer([{ label: 'Pass', value: i + 1 }, { label: 'Comparing', value: `${val1} & ${val2}` }], 'Status:', 'info');
            playNote(200 + val1 * 2);
            playNote(200 + val2 * 2);

            await controlFlow();

            if (val1 > val2) {
                highlightLine(5);
                swaps++;
                updateStats();
                logAction(`Swapping ${val1} & ${val2}`);
                playNote(600);

                let h1 = bars[j].style.height;
                let h2 = bars[j + 1].style.height;

                bars[j].style.height = h2;
                bars[j].dataset.value = val2;
                bars[j].title = val2;

                bars[j + 1].style.height = h1;
                bars[j + 1].dataset.value = val1;
                bars[j + 1].title = val1;

                highlightLine(6);
                await controlFlow();
            }

            bars[j].style.backgroundColor = '#6366f1';
            bars[j + 1].style.backgroundColor = '#6366f1';
        }
        bars[len - i - 1].style.backgroundColor = '#10b981';
    }
    for (let k = 0; k < len; k++) bars[k].style.backgroundColor = '#10b981';
}

async function selectionSortAnimation() {
    const bars = document.getElementsByClassName('bar');
    let len = bars.length;
    highlightLine(0);

    for (let i = 0; i < len; i++) {
        highlightLine(2);
        let minIdx = i;
        bars[i].style.backgroundColor = '#ef4444';
        logAction(`Current minimum assumed at index ${i}`);

        for (let j = i + 1; j < len; j++) {
            highlightLine(4);
            bars[j].style.backgroundColor = '#f59e0b';

            comparisons++;
            updateStats();

            let val1 = parseInt(bars[j].dataset.value);
            let valMin = parseInt(bars[minIdx].dataset.value);

            updateDSVisualizer([{ label: 'Pass', value: i + 1 }, { label: 'Current Min', value: valMin }, { label: 'Checking', value: val1 }], 'Tracking:', 'info');

            playNote(200 + val1 * 2);
            await controlFlow();

            highlightLine(5);
            if (val1 < valMin) {
                highlightLine(6);
                if (minIdx !== i) bars[minIdx].style.backgroundColor = '#6366f1';
                minIdx = j;
                bars[minIdx].style.backgroundColor = '#ef4444';
                logAction(`Found new minimum: ${val1} at index ${j}`);
                playNote(500);
            } else {
                bars[j].style.backgroundColor = '#6366f1';
            }
        }

        highlightLine(9);
        if (minIdx !== i) {
            highlightLine(10);
            swaps++;
            updateStats();
            logAction(`Swapping index ${i} with min index ${minIdx}`);

            let valI = parseInt(bars[i].dataset.value);
            let valMin = parseInt(bars[minIdx].dataset.value);

            let hI = bars[i].style.height;
            let hMin = bars[minIdx].style.height;

            bars[i].style.height = hMin;
            bars[i].dataset.value = valMin;
            bars[i].title = valMin;

            bars[minIdx].style.height = hI;
            bars[minIdx].dataset.value = valI;
            bars[minIdx].title = valI;

            bars[minIdx].style.backgroundColor = '#6366f1';
            await controlFlow();
        }
        bars[i].style.backgroundColor = '#10b981';
    }
}

async function quickSortAnimation() {
    let bars = document.getElementsByClassName('bar');
    highlightLine(0);
    await quickSortRecursive(bars, 0, bars.length - 1);

    // Final green sweep
    for (let i = 0; i < bars.length; i++) bars[i].style.backgroundColor = '#10b981';
}

async function quickSortRecursive(bars, low, high) {
    if (low < high) {
        highlightLine(1);
        highlightLine(2);
        let pi = await partition(bars, low, high);

        highlightLine(3);
        await quickSortRecursive(bars, low, pi - 1);

        highlightLine(4);
        await quickSortRecursive(bars, pi + 1, high);
    } else {
        if (low >= 0 && low < bars.length) bars[low].style.backgroundColor = '#10b981';
    }
}

async function partition(bars, low, high) {
    let pivotVal = parseInt(bars[high].dataset.value);
    bars[high].style.backgroundColor = '#ef4444';
    logAction(`Partitioning with pivot ${pivotVal}`);

    let i = (low - 1);

    for (let j = low; j <= high - 1; j++) {
        bars[j].style.backgroundColor = '#f59e0b';
        comparisons++;
        updateStats();

        let currentVal = parseInt(bars[j].dataset.value);
        updateDSVisualizer([{ label: 'Pivot', value: pivotVal }, { label: 'Checking', value: currentVal }], 'Partition:', 'info');
        playNote(200 + currentVal * 2);
        await controlFlow();

        if (currentVal < pivotVal) {
            i++;
            swaps++;
            updateStats();

            let valI = parseInt(bars[i].dataset.value);
            let hI = bars[i].style.height;
            let hJ = bars[j].style.height;

            bars[i].style.height = hJ;
            bars[i].dataset.value = currentVal;
            bars[i].title = currentVal;

            bars[j].style.height = hI;
            bars[j].dataset.value = valI;
            bars[j].title = valI;

            bars[i].style.backgroundColor = '#f59e0b';
        }
        bars[j].style.backgroundColor = '#6366f1';
    }

    swaps++;
    updateStats();

    let valNext = parseInt(bars[i + 1].dataset.value);
    let hNext = bars[i + 1].style.height;
    let hHigh = bars[high].style.height;

    bars[i + 1].style.height = hHigh;
    bars[i + 1].dataset.value = pivotVal;
    bars[i + 1].title = pivotVal;

    bars[high].style.height = hNext;
    bars[high].dataset.value = valNext;
    bars[high].title = valNext;

    bars[high].style.backgroundColor = '#6366f1';
    bars[i + 1].style.backgroundColor = '#10b981';

    logAction(`Pivot placed at index ${i + 1}`);
    return (i + 1);
}

async function linearSearchAnimation() {
    const bars = document.getElementsByClassName('bar');
    // Reset colors for a fresh search
    for (let i = 0; i < bars.length; i++) bars[i].style.backgroundColor = '#6366f1';

    let parseTarget = parseInt(searchInput.value);
    let target = isNaN(parseTarget) ? arrayData[Math.floor(Math.random() * arrayData.length)] : parseTarget;
    statusText.innerText = `Searching for: ${target}`;
    highlightLine(0);
    logAction(`Searching for ${target}`);

    for (let i = 0; i < bars.length; i++) {
        highlightLine(1);
        bars[i].style.backgroundColor = '#f59e0b';
        comparisons++;
        updateStats();

        highlightLine(2);
        let val = parseInt(bars[i].dataset.value);
        updateDSVisualizer([{ label: 'Target', value: target }, { label: 'Index', value: i }, { label: 'Value', value: val }], 'Searching:', 'info');
        playNote(200 + val * 2);
        await controlFlow();

        if (val === target) {
            highlightLine(3);
            bars[i].style.backgroundColor = '#10b981';
            statusText.innerText = `Found ${target} at index ${i}`;
            logAction(`Found match at index ${i}`);
            playNote(800);
            return;
        } else {
            bars[i].style.backgroundColor = '#6366f1';
        }
    }
    highlightLine(5);
}

async function binarySearchAnimation() {
    const bars = document.getElementsByClassName('bar');
    // Reset colors for a fresh search
    for (let i = 0; i < bars.length; i++) bars[i].style.backgroundColor = '#6366f1';

    let parseTarget = parseInt(searchInput.value);
    let target = isNaN(parseTarget) ? arrayData[Math.floor(Math.random() * arrayData.length)] : parseTarget;
    statusText.innerText = `Searching for: ${target}`;
    highlightLine(0);
    logAction(`Searching for ${target} binary style`);

    let l = 0;
    let r = bars.length - 1;

    while (l <= r) {
        highlightLine(2);
        let mid = Math.floor((l + r) / 2);

        for (let k = l; k <= r; k++) {
            if (k !== mid) bars[k].style.backgroundColor = '#6366f1';
        }

        bars[mid].style.backgroundColor = '#f59e0b';
        comparisons++;
        updateStats();

        highlightLine(3); // mid calc
        highlightLine(4); // check equal

        let val = parseInt(bars[mid].dataset.value);
        updateDSVisualizer([{ label: 'Target', value: target }, { label: 'L', value: l }, { label: 'Mid', value: mid }, { label: 'R', value: r }], 'Pointers:', 'info');
        playNote(200 + val * 2);
        await controlFlow();

        if (val === target) {
            highlightLine(4);
            bars[mid].style.backgroundColor = '#10b981';
            statusText.innerText = `Found ${target} at index ${mid}`;
            logAction(`Found match at index ${mid}`);
            playNote(800);
            return;
        }

        highlightLine(5);
        if (val < target) {
            logAction(`${val} < ${target}, checking right half`);
            l = mid + 1;
            for (let k = 0; k < l; k++) bars[k].style.backgroundColor = '#3e3e3e';
        } else {
            highlightLine(6);
            logAction(`${val} > ${target}, checking left half`);
            r = mid - 1;
            for (let k = r + 1; k < bars.length; k++) bars[k].style.backgroundColor = '#3e3e3e';
        }
    }
    highlightLine(8); // return -1
}

async function jumpSearchAnimation() {
    const bars = document.getElementsByClassName('bar');
    // Reset colors for a fresh search
    for (let i = 0; i < bars.length; i++) bars[i].style.backgroundColor = '#6366f1';

    let parseTarget = parseInt(searchInput.value);
    let target = isNaN(parseTarget) ? arrayData[Math.floor(Math.random() * arrayData.length)] : parseTarget;
    statusText.innerText = `Searching for: ${target}`;
    highlightLine(0);
    logAction(`Searching for ${target} jump style`);

    let n = bars.length;
    let step = Math.floor(Math.sqrt(n));
    let prev = 0;

    highlightLine(1); // n length
    highlightLine(2); // step
    highlightLine(3); // prev

    while (prev < n && parseInt(bars[Math.min(step, n) - 1].dataset.value) < target) {
        highlightLine(4);
        let currEnd = Math.min(step, n) - 1;

        // Highlight block we are jumping over
        for (let k = prev; k <= currEnd; k++) bars[k].style.backgroundColor = '#f59e0b';
        comparisons++;
        updateStats();

        playNote(200 + parseInt(bars[currEnd].dataset.value) * 2);
        updateDSVisualizer([{ label: 'Target', value: target }, { label: 'Step', value: step }, { label: 'Prev', value: prev }, { label: 'End', value: currEnd }], 'Jumping:', 'info');
        await controlFlow();
        logAction(`Jumping to index ${currEnd}, value: ${bars[currEnd].dataset.value}`);

        for (let k = prev; k <= currEnd; k++) bars[k].style.backgroundColor = '#3e3e3e'; // grey out

        highlightLine(5);
        prev = step;
        highlightLine(6);
        step += Math.floor(Math.sqrt(n));

        highlightLine(7);
        if (prev >= n) {
            logAction("Reached end of array");
            return;
        }
    }

    highlightLine(9);
    while (prev < Math.min(step, n)) {
        highlightLine(10);
        bars[prev].style.backgroundColor = '#f59e0b';
        comparisons++;
        updateStats();

        let val = parseInt(bars[prev].dataset.value);
        updateDSVisualizer([{ label: 'Target', value: target }, { label: 'Linear Idx', value: prev }, { label: 'Val', value: val }], 'Linear Search:', 'info');
        playNote(200 + val * 2);
        await controlFlow();

        if (val < target) {
            bars[prev].style.backgroundColor = '#3e3e3e';
            prev++;
            highlightLine(11);
        } else {
            break;
        }
    }

    highlightLine(13);
    if (prev < n && parseInt(bars[prev].dataset.value) === target) {
        bars[prev].style.backgroundColor = '#10b981';
        statusText.innerText = `Found ${target} at index ${prev}`;
        logAction(`Found match at index ${prev}`);
        playNote(800);
        return;
    }

    highlightLine(14);
}

async function insertionSortAnimation() {
    const bars = document.getElementsByClassName('bar');
    let len = bars.length;
    highlightLine(0);

    for (let i = 1; i < len; i++) {
        highlightLine(1);
        let key = parseInt(bars[i].dataset.value);
        let heightKey = bars[i].style.height;
        bars[i].style.backgroundColor = '#ef4444';
        logAction(`Processing element ${key} at index ${i}`);

        highlightLine(2);
        let j = i - 1;
        highlightLine(3);

        while (j >= 0) {
            highlightLine(4);
            bars[j].style.backgroundColor = '#f59e0b';

            comparisons++;
            updateStats();

            let valJ = parseInt(bars[j].dataset.value);
            updateDSVisualizer([{ label: 'Key', value: key }, { label: 'Checking', value: valJ }], 'Insertion:', 'info');
            playNote(200 + valJ * 2);
            await controlFlow();

            if (valJ > key) {
                highlightLine(5);
                swaps++; // Technically shifting
                updateStats();
                logAction(`Shifting ${valJ} to index ${j + 1}`);

                let hJ = bars[j].style.height;
                bars[j + 1].style.height = hJ;
                bars[j + 1].dataset.value = valJ;
                bars[j + 1].title = valJ;

                bars[j].style.backgroundColor = '#6366f1';
                j = j - 1;
                highlightLine(6);
            } else {
                bars[j].style.backgroundColor = '#6366f1';
                break;
            }
        }

        highlightLine(8);
        logAction(`Placing key ${key} at index ${j + 1}`);
        bars[j + 1].style.height = heightKey;
        bars[j + 1].dataset.value = key;
        bars[j + 1].title = key;

        // Color the sorted part green (0 to i)
        for (let k = 0; k <= i; k++) {
            bars[k].style.backgroundColor = '#10b981';
        }
        playNote(600);
        await controlFlow();
    }
}

async function mergeSortAnimation() {
    const bars = document.getElementsByClassName('bar');
    highlightLine(4); // mergeSort start
    await mergeSortRecursive(bars, 0, bars.length - 1);

    // Final green sweep
    for (let i = 0; i < bars.length; i++) {
        bars[i].style.backgroundColor = '#10b981';
        playNote(800 + i * 10);
        await new Promise(r => setTimeout(r, 20));
    }
}

async function mergeSortRecursive(bars, l, r) {
    if (l >= r) {
        return;
    }
    const m = l + Math.floor((r - l) / 2);

    await mergeSortRecursive(bars, l, m);
    await mergeSortRecursive(bars, m + 1, r);
    await merge(bars, l, m, r);
}

async function merge(bars, l, m, r) {
    logAction(`Merging range [${l}, ${m}] and [${m + 1}, ${r}]`);

    const n1 = m - l + 1;
    const n2 = r - m;

    // Create temp arrays
    let LNodes = [];
    let RNodes = [];

    for (let i = 0; i < n1; i++) {
        bars[l + i].style.backgroundColor = '#ef4444';
        LNodes.push({
            val: parseInt(bars[l + i].dataset.value),
            height: bars[l + i].style.height
        });
    }
    for (let j = 0; j < n2; j++) {
        bars[m + 1 + j].style.backgroundColor = '#f59e0b';
        RNodes.push({
            val: parseInt(bars[m + 1 + j].dataset.value),
            height: bars[m + 1 + j].style.height
        });
    }
    await controlFlow();

    let i = 0, j = 0, k = l;

    while (i < n1 && j < n2) {
        comparisons++;
        updateStats();
        updateDSVisualizer([{ label: 'L Val', value: LNodes[i].val }, { label: 'R Val', value: RNodes[j].val }], 'Merging:', 'info');
        playNote(300 + LNodes[i].val);

        if (LNodes[i].val <= RNodes[j].val) {
            await updateBar(bars[k], LNodes[i].val, LNodes[i].height, '#10b981');
            i++;
        } else {
            await updateBar(bars[k], RNodes[j].val, RNodes[j].height, '#10b981');
            j++;
        }
        k++;
    }

    while (i < n1) {
        await updateBar(bars[k], LNodes[i].val, LNodes[i].height, '#10b981');
        i++;
        k++;
    }

    while (j < n2) {
        await updateBar(bars[k], RNodes[j].val, RNodes[j].height, '#10b981');
        j++;
        k++;
    }
}

async function updateBar(bar, val, height, color) {
    swaps++; // Count as write
    updateStats();

    bar.style.height = height;
    bar.dataset.value = val;
    bar.title = val;
    bar.style.backgroundColor = color;

    playNote(400 + val); // write sound
    await controlFlow();
}

// Heap Sort Animation
async function heapSortAnimation() {
    const bars = document.getElementsByClassName('bar');
    let n = bars.length;
    highlightLine(0);

    for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
        highlightLine(2);
        await heapify(bars, n, i);
    }

    for (let i = n - 1; i > 0; i--) {
        highlightLine(5);

        let tempVal = parseInt(bars[0].dataset.value);
        let tempHeight = bars[0].style.height;
        let targetVal = parseInt(bars[i].dataset.value);
        let targetHeight = bars[i].style.height;

        bars[0].style.backgroundColor = '#ef4444';
        bars[i].style.backgroundColor = '#ef4444';
        await controlFlow();

        await updateBar(bars[0], targetVal, targetHeight, '#f59e0b');
        await updateBar(bars[i], tempVal, tempHeight, '#10b981');

        bars[0].style.backgroundColor = '#6366f1';

        highlightLine(9);
        await heapify(bars, i, 0);
    }
    bars[0].style.backgroundColor = '#10b981';
}

async function heapify(bars, n, i) {
    let largest = i;
    let l = 2 * i + 1;
    let r = 2 * i + 2;

    if (l < n) {
        comparisons++;
        updateStats();
        if (parseInt(bars[l].dataset.value) > parseInt(bars[largest].dataset.value)) {
            largest = l;
        }
    }

    if (r < n) {
        comparisons++;
        updateStats();
        if (parseInt(bars[r].dataset.value) > parseInt(bars[largest].dataset.value)) {
            largest = r;
        }
    }

    if (largest !== i) {
        let tempVal = parseInt(bars[i].dataset.value);
        let tempHeight = bars[i].style.height;
        let tempValL = parseInt(bars[largest].dataset.value);
        let tempHeightL = bars[largest].style.height;

        bars[i].style.backgroundColor = '#ef4444';
        bars[largest].style.backgroundColor = '#ef4444';
        updateDSVisualizer([{ label: 'Root', value: tempVal }, { label: 'Largest', value: tempValL }], 'Heapifying:', 'info');
        playNote(300 + tempVal);
        await controlFlow();

        await updateBar(bars[i], tempValL, tempHeightL, '#f59e0b');
        await updateBar(bars[largest], tempVal, tempHeight, '#f59e0b');

        bars[i].style.backgroundColor = '#6366f1';
        bars[largest].style.backgroundColor = '#6366f1';

        await heapify(bars, n, largest);
    }
}

// Graph Algorithms

async function bfsAnimation() {
    const startNode = graphStartNode;
    const visited = new Set();
    const queue = [startNode];
    visited.add(startNode);
    comparisons = visited.size;
    swaps = queue.length;
    updateStats();
    updateDSVisualizer(queue, 'Queue:', 'queue');

    highlightLine(0);
    logAction(`Starting BFS from node ${(getNode(startNode) || {}).label || startNode}`);

    const startEl = document.getElementById(`node-${startNode}`);
    if (startEl) startEl.classList.add('active');

    while (queue.length > 0) {
        highlightLine(5);
        const u = queue.shift();
        swaps = queue.length;
        updateStats();
        updateDSVisualizer(queue, 'Queue:', 'queue');

        const uEl = document.getElementById(`node-${u}`);
        if (uEl) {
            uEl.classList.remove('active');
            uEl.classList.add('current');
        }

        logAction(`Visiting Node ${(getNode(u) || {}).label || u}`);
        playNote(300 + u * 20);
        await controlFlow();

        const neighbors = graphData.adjacency[u];
        for (let v of neighbors) {
            highlightLine(8);

            // Highlight edge
            let edgeId = `edge-${Math.min(u, v)}-${Math.max(u, v)}`;
            let line = document.getElementById(edgeId);
            if (line) {
                line.style.stroke = '#f59e0b';
                line.style.strokeWidth = '4';
            }

            await controlFlow();

            if (!visited.has(v)) {
                highlightLine(9);
                visited.add(v);
                queue.push(v);
                comparisons = visited.size;
                swaps = queue.length;
                updateStats();
                updateDSVisualizer(queue, 'Queue:', 'queue');

                logAction(`Discovered Node ${(getNode(v) || {}).label || v}`);
                const vEl = document.getElementById(`node-${v}`);
                if (vEl) vEl.classList.add('active'); // In queue

                if (line) line.classList.add('traversed');
                playNote(500);
            }

            if (line) {
                line.style.stroke = '';
                line.style.strokeWidth = '';
            }
        }

        if (uEl) {
            uEl.classList.remove('current');
            uEl.classList.add('visited');
        }
        if (uEl) {
            uEl.classList.remove('current');
            uEl.classList.add('visited');
        }
    }
}

async function dfsAnimation() {
    const startNode = graphStartNode;
    const visited = new Set();
    const stack = [];

    await dfsRecursive(startNode, visited, 0, stack);
}

async function dfsRecursive(u, visited, depth, stack) {
    stack.push(u);
    updateDSVisualizer(stack, 'Call Stack:', 'stack');
    highlightLine(0);
    if (visited.has(u)) return;

    visited.add(u);
    comparisons = visited.size;
    swaps = Math.max(swaps, depth);
    updateStats();

    highlightLine(2);

    logAction(`Visiting Node ${(getNode(u) || {}).label || u}`);
    const uEl = document.getElementById(`node-${u}`);
    if (uEl) uEl.classList.add('current');
    playNote(300 + u * 20);
    await controlFlow();

    const neighbors = graphData.adjacency[u];
    for (let v of neighbors) {
        highlightLine(5);

        if (!visited.has(v)) {
            // Highlight edge
            let edgeId = `edge-${Math.min(u, v)}-${Math.max(u, v)}`;
            let line = document.getElementById(edgeId);
            if (line) {
                line.classList.add('traversed');
            }

            highlightLine(8);
            await dfsRecursive(v, visited, depth + 1, stack);

            // Backtracking visual
            if (uEl) uEl.classList.add('current');
            logAction(`Backtracking to Node ${(getNode(u) || {}).label || u}`);
            await controlFlow();
        }
    }

    if (uEl) {
        uEl.classList.remove('current');
        uEl.classList.add('visited');
    }

    stack.pop();
    updateDSVisualizer(stack, 'Call Stack:', 'stack');
}

async function dijkstraAnimation() {
    const startNode = graphStartNode;
    const distances = {};
    const visited = new Set();
    const pq = []; // Array used as priority queue [{node, dist}]
    const parent = {}; // For path reconstruction

    // UI Distance tracking (for visual representation within nodes or below them)
    // Create distance labels outside the nodes to avoid editing original HTML too much
    for (let u in graphData.adjacency) {
        distances[u] = Infinity;
        let nodeEl = document.getElementById(`node-${u}`);
        if (nodeEl) {
            let distDisplay = document.createElement("div");
            distDisplay.id = `dist-${u}`;
            distDisplay.style.position = "absolute";
            distDisplay.style.bottom = "-20px";
            distDisplay.style.width = "40px";
            distDisplay.style.textAlign = "center";
            distDisplay.style.color = "#a5b4fc";
            distDisplay.style.fontSize = "12px";
            distDisplay.innerText = "∞";
            nodeEl.appendChild(distDisplay);
        }
    }

    distances[startNode] = 0;
    parent[startNode] = null;
    document.getElementById(`dist-${startNode}`).innerText = "0";
    pq.push({ node: startNode, dist: 0 });
    updateDSVisualizer(pq, 'Priority Q:', 'pq');

    logAction(`Starting Dijkstra's from node ${(getNode(startNode) || {}).label || startNode}`);
    highlightLine(0);
    highlightLine(1);
    highlightLine(2);
    highlightLine(3);
    highlightLine(5);
    highlightLine(6);

    while (pq.length > 0) {
        highlightLine(8);

        // Priority queue pop (O(n) for simplicity in array)
        pq.sort((a, b) => a.dist - b.dist);
        let currObj = pq.shift();
        updateDSVisualizer(pq, 'Priority Q:', 'pq');
        let u = currObj.node;

        if (visited.has(u)) continue;
        visited.add(u);
        comparisons = visited.size;
        updateStats();
        highlightLine(9);

        const uEl = document.getElementById(`node-${u}`);
        if (uEl) {
            uEl.classList.remove('active');
            uEl.classList.add('current');
        }

        logAction(`Currently at Node ${(getNode(u) || {}).label || u} (Dist: ${distances[u]})`);
        playNote(300 + u * 20);
        await controlFlow();

        const neighbors = graphData.adjacency[u];
        for (let v of neighbors) {
            if (visited.has(v)) continue;
            highlightLine(10);

            let edgeIdKey = `${Math.min(u, v)}-${Math.max(u, v)}`;
            let line = document.getElementById(`edge-${edgeIdKey}`);
            let weight = graphData.weights[edgeIdKey];
            let newDist = distances[u] + weight;
            highlightLine(11);
            highlightLine(12);

            logAction(`Checking edge to ${(getNode(v) || {}).label || v} (Weight: ${weight}). New dist: ${newDist}`);
            if (line) {
                line.style.stroke = '#f59e0b';
                line.style.strokeWidth = '4';
            }
            const vEl = document.getElementById(`node-${v}`);
            if (vEl && !vEl.classList.contains('current')) vEl.classList.add('active');

            await controlFlow();

            highlightLine(13);
            if (newDist < distances[v]) {
                distances[v] = newDist;
                parent[v] = u;
                document.getElementById(`dist-${v}`).innerText = newDist;
                pq.push({ node: v, dist: newDist });
                updateDSVisualizer(pq, 'Priority Q:', 'pq');
                swaps++;
                updateStats();

                highlightLine(14);
                highlightLine(15);
                logAction(`Updated distance for Node ${(getNode(v) || {}).label || v} to ${newDist}`);
                playNote(500 + newDist * 5);

                if (line) line.classList.add('traversed');

                await controlFlow();
            }

            if (line) {
                line.style.stroke = '';
                line.style.strokeWidth = '';
            }
        }

        if (uEl) {
            uEl.classList.remove('current');
            uEl.classList.add('visited');
        }
    }

    // Shortest Path Reconstruction Animation!
    logAction("Reconstructing Shortest Path Tree...");
    updateDSVisualizer([{ label: 'Status', value: 'Reconstructing Paths' }], 'Dijkstra:', 'info');

    // Dim all edges first
    const allLines = document.querySelectorAll('line');
    allLines.forEach(line => {
        line.style.opacity = '0.15';
        line.style.strokeWidth = '1';
        line.classList.remove('traversed');
    });

    // Light up only the shortest paths
    for (let node in parent) {
        let p = parent[node];
        if (p !== null && p !== undefined) {
            let edgeIdKey = `${Math.min(node, p)}-${Math.max(node, p)}`;
            let finalLine = document.getElementById(`edge-${edgeIdKey}`);

            if (finalLine) {
                finalLine.style.opacity = '1';
                finalLine.style.stroke = '#fcd34d'; // Gold color to indicate shortest path
                finalLine.style.strokeWidth = '5';
                playNote(400 + parseInt(node) * 10);
                await controlFlow();
                await new Promise(r => setTimeout(r, 100)); // Step effect
            }
        }
    }

    updateDSVisualizer([{ label: 'Status', value: 'Complete' }], 'Dijkstra:', 'info');
}

async function astarAnimation() {
    const startNode = graphStartNode;
    const targetNode = graphTargetNode;

    if (startNode === null || targetNode === null) {
        alert('Please define both a Start node (Right Click) and a Target node (Shift + Right Click) for A*.');
        return;
    }

    const gScore = {};
    const fScore = {};
    const parent = {};
    const openSet = []; // [{node, f}]
    const closedSet = new Set();

    // Heuristic: Euclidean distance
    const heuristic = (uId, vId) => {
        const u = getNode(uId);
        const v = getNode(vId);
        if (!u || !v) return 0;
        const dx = u.x - v.x;
        const dy = u.y - v.y;
        return Math.sqrt(dx * dx + dy * dy) / 10; // Scaled down to be somewhat comparable to random weights 1-20
    };

    for (let u in graphData.adjacency) {
        gScore[u] = Infinity;
        fScore[u] = Infinity;
        parent[u] = null;

        let nodeEl = document.getElementById(`node-${u}`);
        if (nodeEl) {
            let distDisplay = document.createElement("div");
            distDisplay.id = `dist-${u}`;
            distDisplay.style.position = "absolute";
            distDisplay.style.bottom = "-20px";
            distDisplay.style.width = "40px";
            distDisplay.style.textAlign = "center";
            distDisplay.style.color = "#a5b4fc";
            distDisplay.style.fontSize = "12px";
            distDisplay.innerText = "∞";
            nodeEl.appendChild(distDisplay);
        }
    }

    gScore[startNode] = 0;
    fScore[startNode] = heuristic(startNode, targetNode);
    document.getElementById(`dist-${startNode}`).innerText = `0 (f:${Math.floor(fScore[startNode])})`;
    openSet.push({ node: startNode, f: fScore[startNode] });

    updateDSVisualizer(openSet, 'Open Set:', 'pq');
    logAction(`Starting A* from ${(getNode(startNode) || {}).label || startNode} to ${(getNode(targetNode) || {}).label || targetNode}`);

    highlightLine(0);
    highlightLine(6);
    highlightLine(7);
    highlightLine(9);

    while (openSet.length > 0) {
        highlightLine(12);

        // Priority queue pop
        openSet.sort((a, b) => a.f - b.f);
        let currObj = openSet.shift();
        let u = currObj.node;

        updateDSVisualizer(openSet, 'Open Set:', 'pq');
        highlightLine(13);

        const uEl = document.getElementById(`node-${u}`);
        if (uEl) {
            uEl.classList.remove('active');
            uEl.classList.add('current');
        }

        logAction(`Currently at Node ${(getNode(u) || {}).label || u} (fScore: ${Math.floor(fScore[u])})`);
        playNote(300 + u * 20);
        await controlFlow();

        highlightLine(14);
        if (u === targetNode) {
            logAction("Target Found! Reconstructing Path...");
            break;
        }

        closedSet.add(u);
        comparisons = closedSet.size;
        updateStats();

        const neighbors = graphData.adjacency[u];
        for (let v of neighbors) {
            highlightLine(16);
            if (closedSet.has(v)) continue;

            let edgeIdKey = `${Math.min(u, v)}-${Math.max(u, v)}`;
            let line = document.getElementById(`edge-${edgeIdKey}`);
            let weight = graphData.weights[edgeIdKey];

            highlightLine(17);
            let tentative_gScore = gScore[u] + weight;

            if (line) {
                line.style.stroke = '#f59e0b';
                line.style.strokeWidth = '4';
            }
            const vEl = document.getElementById(`node-${v}`);
            if (vEl && !vEl.classList.contains('current')) vEl.classList.add('active');

            logAction(`Checking edge to ${(getNode(v) || {}).label || v} (Weight: ${weight}). Tentative gScore: ${Math.floor(tentative_gScore)}`);
            await controlFlow();

            highlightLine(18);
            if (tentative_gScore < gScore[v]) {
                parent[v] = u;
                gScore[v] = tentative_gScore;

                highlightLine(20);
                fScore[v] = gScore[v] + heuristic(v, targetNode);

                document.getElementById(`dist-${v}`).innerText = `${Math.floor(gScore[v])} (f:${Math.floor(fScore[v])})`;

                highlightLine(21);
                if (!openSet.find(o => o.node === v)) {
                    openSet.push({ node: v, f: fScore[v] });
                } else {
                    // Update f score if already in openSet
                    let existing = openSet.find(o => o.node === v);
                    existing.f = fScore[v];
                }

                swaps++;
                updateStats();
                updateDSVisualizer(openSet, 'Open Set:', 'pq');

                logAction(`Updated stats for Node ${(getNode(v) || {}).label || v}`);
                playNote(500 + tentative_gScore * 5);

                if (line) line.classList.add('traversed');
                await controlFlow();
            }

            if (line) {
                line.style.stroke = '';
                line.style.strokeWidth = '';
            }
        }

        if (uEl && u !== targetNode && u !== startNode) {
            uEl.classList.remove('current');
            uEl.classList.add('visited');
        }
    }

    // Path Reconstruction
    updateDSVisualizer([{ label: 'Status', value: 'Reconstructing Path' }], 'A*:', 'info');

    // Dim all edges first
    const allLines = document.querySelectorAll('line');
    allLines.forEach(line => {
        line.style.opacity = '0.15';
        line.style.strokeWidth = '1';
        line.classList.remove('traversed');
    });

    let curr = targetNode;
    let path = [];
    while (curr !== null) {
        path.push(curr);
        let p = parent[curr];
        if (p !== null && p !== undefined) {
            let edgeIdKey = `${Math.min(curr, p)}-${Math.max(curr, p)}`;
            let finalLine = document.getElementById(`edge-${edgeIdKey}`);
            if (finalLine) {
                finalLine.style.opacity = '1';
                finalLine.style.stroke = '#22c55e'; // Bright green for A* final path
                finalLine.style.strokeWidth = '5';
                playNote(400 + parseInt(curr) * 10);
                await controlFlow();
                await new Promise(r => setTimeout(r, 100)); // Step effect
            }
        }
        curr = p;
    }

    updateDSVisualizer([{ label: 'Status', value: 'Complete' }], 'A*:', 'info');
}

async function primAnimation() {
    const startNode = graphStartNode;
    const keyDist = {};
    const parent = {};
    const mstSet = new Set();
    const pq = [];

    // UI Distance tracking
    for (let u in graphData.adjacency) {
        keyDist[u] = Infinity;
        parent[u] = null;
        let nodeEl = document.getElementById(`node-${u}`);
        if (nodeEl) {
            let distDisplay = document.createElement("div");
            distDisplay.id = `dist-${u}`;
            distDisplay.style.position = "absolute";
            distDisplay.style.bottom = "-20px";
            distDisplay.style.width = "40px";
            distDisplay.style.textAlign = "center";
            distDisplay.style.color = "#a5b4fc";
            distDisplay.style.fontSize = "12px";
            distDisplay.innerText = "∞";
            nodeEl.appendChild(distDisplay);
        }
    }

    keyDist[startNode] = 0;
    document.getElementById(`dist-${startNode}`).innerText = "0";
    pq.push({ node: startNode, dist: 0 });
    updateDSVisualizer(pq, 'Priority Q:', 'pq');

    logAction(`Starting Prim's from node ${(getNode(startNode) || {}).label || startNode}`);
    highlightLine(0);
    highlightLine(1);
    highlightLine(2);
    highlightLine(3);
    highlightLine(5);
    highlightLine(6);
    highlightLine(7);
    highlightLine(8);

    while (pq.length > 0) {
        highlightLine(10);
        highlightLine(11);

        pq.sort((a, b) => a.dist - b.dist);
        let currObj = pq.shift();
        let u = currObj.node;
        updateDSVisualizer(pq, 'Priority Q:', 'pq');

        if (mstSet.has(u)) continue;
        mstSet.add(u);
        comparisons = mstSet.size; // nodes in MST
        updateStats();

        highlightLine(12);

        const uEl = document.getElementById(`node-${u}`);
        if (uEl) {
            uEl.classList.remove('active');
            uEl.classList.add('visited'); // in MST
        }

        // Highlight edge to parent
        if (parent[u] !== null) {
            let edgeIdKey = `${Math.min(u, parent[u])}-${Math.max(u, parent[u])}`;
            let line = document.getElementById(`edge-${edgeIdKey}`);
            if (line) {
                line.style.stroke = '#10b981'; // MST edge green
                line.style.strokeWidth = '4';
                line.classList.add('traversed');
                swaps++; // edges in MST
                updateStats();
            }
        }

        logAction(`Added Node ${(getNode(u) || {}).label || u} to MST`);
        playNote(300 + u * 20);
        await controlFlow();

        const neighbors = graphData.adjacency[u];
        highlightLine(13);
        for (let v of neighbors) {
            if (mstSet.has(v)) continue;
            highlightLine(14);

            let edgeIdKey = `${Math.min(u, v)}-${Math.max(u, v)}`;
            let line = document.getElementById(`edge-${edgeIdKey}`);
            let weight = graphData.weights[edgeIdKey];

            if (line) {
                line.style.stroke = '#f59e0b';
                line.style.strokeWidth = '4';
            }
            const vEl = document.getElementById(`node-${v}`);
            if (vEl && !vEl.classList.contains('visited')) vEl.classList.add('active');

            logAction(`Checking edge to ${(getNode(v) || {}).label || v} (Weight: ${weight})`);
            playNote(200 + weight * 5);
            await controlFlow();

            if (weight < keyDist[v]) {
                highlightLine(15);
                keyDist[v] = weight;
                parent[v] = u;
                document.getElementById(`dist-${v}`).innerText = weight;
                pq.push({ node: v, dist: weight });
                updateDSVisualizer(pq, 'Priority Q:', 'pq');

                logAction(`Updated key for Node ${(getNode(v) || {}).label || v} to ${weight}`);
                playNote(500 + weight * 5);
                await controlFlow();
            }

            if (line && line.style.stroke !== 'rgb(16, 185, 129)') { // don't reset MST edges
                line.style.stroke = '';
                line.style.strokeWidth = '';
            }
        }
    }
}

async function shellSortAnimation() {
    const bars = document.getElementsByClassName('bar');
    let n = bars.length;
    highlightLine(0);
    highlightLine(1);

    for (let gap = Math.floor(n / 2); gap > 0; gap = Math.floor(gap / 2)) {
        highlightLine(2);
        logAction(`Current Gap: ${gap}`);
        for (let i = gap; i < n; i += 1) {
            highlightLine(3);
            let temp = parseInt(bars[i].dataset.value);
            let tempHeight = bars[i].style.height;
            bars[i].style.backgroundColor = '#ef4444';

            highlightLine(4);
            highlightLine(5);
            let j;

            for (j = i; j >= gap; j -= gap) {
                highlightLine(6);
                let valJgap = parseInt(bars[j - gap].dataset.value);
                bars[j - gap].style.backgroundColor = '#f59e0b';

                comparisons++;
                updateStats();
                updateDSVisualizer([{ label: 'Gap', value: gap }, { label: 'Key', value: temp }, { label: 'Checking', value: valJgap }], 'ShellSort:', 'info');
                playNote(200 + valJgap * 2);
                await controlFlow();

                if (valJgap > temp) {
                    highlightLine(7);
                    swaps++;
                    updateStats();
                    bars[j].style.height = bars[j - gap].style.height;
                    bars[j].dataset.value = valJgap;
                    bars[j].title = valJgap;
                    logAction(`Moving ${valJgap} to index ${j}`);
                    playNote(400 + valJgap * 2);
                    bars[j - gap].style.backgroundColor = '#6366f1';
                    await controlFlow();
                } else {
                    bars[j - gap].style.backgroundColor = '#6366f1';
                    break;
                }
            }
            highlightLine(9);
            bars[j].style.height = tempHeight;
            bars[j].dataset.value = temp;
            bars[j].title = temp;
            bars[i].style.backgroundColor = '#6366f1';

            playNote(600);
            await controlFlow();
        }
    }

    // Final green sweep
    for (let i = 0; i < bars.length; i++) {
        bars[i].style.backgroundColor = '#10b981';
    }
}

async function exponentialSearchAnimation() {
    const bars = document.getElementsByClassName('bar');
    for (let i = 0; i < bars.length; i++) bars[i].style.backgroundColor = '#6366f1';

    let parseTarget = parseInt(searchInput.value);
    let target = isNaN(parseTarget) ? arrayData[Math.floor(Math.random() * arrayData.length)] : parseTarget;
    statusText.innerText = `Searching for: ${target}`;
    highlightLine(0);
    logAction(`Searching for ${target} exponential style`);

    let n = bars.length;
    highlightLine(1);

    if (parseInt(bars[0].dataset.value) === target) {
        bars[0].style.backgroundColor = '#10b981';
        statusText.innerText = `Found ${target} at index 0`;
        playNote(800);
        return;
    }

    highlightLine(2);
    let i = 1;

    highlightLine(3);
    while (i < n && parseInt(bars[i].dataset.value) <= target) {
        highlightLine(4);
        bars[i].style.backgroundColor = '#f59e0b';
        comparisons++;
        updateStats();

        let val = parseInt(bars[i].dataset.value);
        updateDSVisualizer([{ label: 'Target', value: target }, { label: 'Bound', value: i }, { label: 'Val', value: val }], 'Bounds:', 'info');
        playNote(200 + val * 2);
        logAction(`Bound doubled to index ${i} (value ${val})`);
        await controlFlow();

        bars[i].style.backgroundColor = '#3e3e3e'; // grey out
        i = i * 2;
    }

    highlightLine(6);
    // Binary Search segment
    let l = Math.floor(i / 2);
    let r = Math.min(i, n - 1);

    logAction(`Doing Binary Search between ${l} and ${r}`);

    while (l <= r) {
        let mid = Math.floor((l + r) / 2);

        for (let k = l; k <= r; k++) {
            if (k !== mid) bars[k].style.backgroundColor = '#6366f1';
        }

        bars[mid].style.backgroundColor = '#f59e0b';
        comparisons++;
        updateStats();

        let val = parseInt(bars[mid].dataset.value);
        updateDSVisualizer([{ label: 'Target', value: target }, { label: 'L', value: l }, { label: 'Mid', value: mid }, { label: 'R', value: r }], 'Binary:', 'info');
        playNote(200 + val * 2);
        await controlFlow();

        if (val === target) {
            bars[mid].style.backgroundColor = '#10b981';
            statusText.innerText = `Found ${target} at index ${mid}`;
            logAction(`Found match at index ${mid}`);
            playNote(800);
            return;
        }

        if (val < target) {
            logAction(`${val} < ${target}, checking right`);
            l = mid + 1;
        } else {
            logAction(`${val} > ${target}, checking left`);
            r = mid - 1;
        }
    }
    statusText.innerText = `${target} not found`;
}

// Start
init();


function getNode(id) { return graphData.nodes.find(n => n.id === id); }

// Global Cursor Glow Animation
const cursorGlow = document.querySelector('.cursor-glow');
if (cursorGlow) {
    document.addEventListener('mousemove', (e) => {
        // Optimize using requestAnimationFrame
        requestAnimationFrame(() => {
            cursorGlow.style.left = `${e.clientX}px`;
            cursorGlow.style.top = `${e.clientY}px`;
        });
    });
}









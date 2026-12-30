let rng = new Random();

class BoxModel {
    constructor(
        n_balls = 100,
        n_reds = 5,
        replace_reds = true,
        replace_blues = true
    ) {
        this.n_samples = 0;
        this.reds_drawn = 0;
        this.n_blues = n_balls - n_reds;
        this.n_reds = n_reds;
        this.replace_reds = replace_reds;
        this.replace_blues = replace_blues;
    }
    draw_item() {
        const n_balls = this.n_reds + this.n_blues;
        const is_red_drawn = rng.uniform(0, n_balls) < this.n_reds;
        if (is_red_drawn) {
            this.reds_drawn += 1;
            if (!this.replace_reds) {
                this.n_reds -= 1;
            }
        } else {
            if (!this.replace_blues) {
                this.n_blues -= 1;
            }
        }
        this.n_samples += 1;
    }
}

const N_SAMPLES = 1000;
const STEP_INTERVAL = 100;
let continue_flag = false;

let pdf_plot = new plotlyPlot("pdfPlot", ["k", "p(k)"], [10, 15, 40, 60]);
pdf_plot.setRanges(true, [-0.1, 1.1]);
pdf_plot.reset();

const COLORS = ["#c11", "#05a"];

let n_balls = 100;
let n_reds = 5;

let binom_boxes = new BoxModel(n_balls, n_reds, true, true);
let hyper_boxes = new BoxModel(n_balls, n_reds, false, false);

const HIST_TAIL_MULT = 2.5;
let hist_taken = 0;
let hist_vals = [];
let hist_binom = [];
let hist_hyper = [];

function sample_boxes() {
    let binom_sample = Array(N_SAMPLES).fill(null);
    let hyper_sample = Array(N_SAMPLES).fill(null);
    for (let i = 0; i < N_SAMPLES; i += 1) {
        binom_boxes[i].draw_item();
        binom_sample[i] = binom_boxes[i].reds_drawn;
        hyper_boxes[i].draw_item();
        hyper_sample[i] = hyper_boxes[i].reds_drawn;
    }
    return [binom_sample, hyper_sample];
}

function update_histograms(histogram_max, binom_sample, hyper_sample) {
    hist_taken = 0;
    hist_vals = Array(histogram_max + 1)
        .fill(null)
        .map((v, i) => i);
    hist_binom = Array(histogram_max + 1).fill(0);
    hist_hyper = Array(histogram_max + 1).fill(0);

    let idx;
    for (idx = 0; idx < N_SAMPLES; idx += 1) {
        hist_binom[binom_sample[idx]] += 1;
        hist_hyper[hyper_sample[idx]] += 1;
    }
    hist_taken = hist_taken + N_SAMPLES;
}

function plot_histograms() {
    pdf_plot.update(
        [hist_vals, hist_vals],
        [
            hist_hyper.map((v) => v / hist_taken),
            hist_binom.map((v) => v / hist_taken),
        ],
        "lines+markers",
        COLORS
    );
}

function frame(n_draws) {
    let binom_sample, hyper_sample;
    [binom_sample, hyper_sample] = sample_boxes();

    const histogram_max = Math.min(n_balls, Math.ceil(n_reds * HIST_TAIL_MULT));
    update_histograms(histogram_max, binom_sample, hyper_sample);

    plot_histograms();

    document.getElementById("pdfPlotTitleLabel").innerHTML = n_draws;

    if (continue_flag && n_draws < n_balls) {
        window.setTimeout(() => frame(n_draws + 1), STEP_INTERVAL);
    } else {
        iterate_btn.disabled = false;
        if (n_draws >= n_balls) {
            stop_btn.click();
        }
    }
}

// events
let iterate_btn = document.getElementById("iterate");
iterate_btn.addEventListener("click", () => {
    iterate_btn.disabled = true;
    stop_btn.disabled = false;
    continue_flag = true;

    n_balls = parseInt(document.getElementById("n_balls").value);
    n_reds = parseInt(document.getElementById("n_reds").value);

    if (n_reds > n_balls) {
        n_reds = n_balls;
    }
    document.getElementById("n_reds").value = n_reds;

    binom_boxes = Array(N_SAMPLES)
        .fill(null)
        .map(() => new BoxModel(n_balls, n_reds, true, true));
    hyper_boxes = Array(N_SAMPLES)
        .fill(null)
        .map(() => new BoxModel(n_balls, n_reds, false, false));

    frame(1);
});
let stop_btn = document.getElementById("stop");
stop_btn.addEventListener("click", () => {
    stop_btn.disabled = true;
    continue_flag = false;
});

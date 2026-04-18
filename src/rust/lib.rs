use glm::Vec2;
use wasm_bindgen::prelude::*;

#[wasm_bindgen]
pub fn greet(name: &str) -> String {
    format!("Hello from Rust, {}!", name)
}

fn cooling_ode(_t: f64, y: f64) -> f64 {
    -0.5 * y
}

pub fn solve_euler(y_0: f64, t_0: f64, t_end: f64, dt: f64) -> Vec<(f64, f64)> {
    let mut t = t_0;
    let mut y = y_0;

    let mut hist = Vec::new();
    hist.push((t, y));

    while t < t_end {
        let c_slope = cooling_ode(t, y);
        y += c_slope * dt;
        t += dt;
        hist.push((t, y));
    }
    hist
}

fn main() {
    let res = solve_euler(100.0, 0.0, 10.0, 0.1);
    for (t, y) in res {
        println!("t: {}, y: {}", t, y);
    }
}

// #[wasm_bindgen]
// pub struct EulerSolver {
//     dt: f64,
// }

// #[wasm_bindgen]
// impl EulerSolver {
//     #[wasm_bindgen(constructor)]
//     pub fn new(dt: f64) -> EulerSolver {
//         EulerSolver { dt }
//     }
//     pub fn solve(&self, t0: f64, y0: f64, t_max: f64, dydt: &Fn) -> Vec<(f64, f64)> {
//         let mut t = t0;
//         let mut y = y0;
//     }
// }

const size: usize = 15;

fn diffuse(
    current_grid: &[[f64; size]; size],
    next_grid: &mut [[f64; size]; size],
    diffusion_rate: f64,
    dt: f64,
) {
    for y in 1..(size - 1) {
        for x in 1..(size - 1) {
            #[rustfmt::skip]
            let avg_neighbor = (
                current_grid[y - 1][x] +
                current_grid[y + 1][x] +
                current_grid[y][x - 1] +
                current_grid[y][x + 1])/4.0;
            let sloppy_joe = diffusion_rate * (avg_neighbor - current_grid[y][x]);
            next_grid[y][x] = current_grid[y][x] + sloppy_joe * dt;
        }
    }
}
fn print_grid(grid: &mut [[f64; size]; size]) {
    for y in 0..size {
        for x in 0..size {
            let val = grid[y][x].round();
            if val >= 0.5 {
                print!("*");
            } else {
                print!(" ");
            }
        }
        println!();
    }
    print!("\n\n");
}
fn main() {
    let mut grid_a = [[0.0; size]; size];
    let mut grid_b = [[0.0; size]; size];

    grid_a[7][7] = 10.0;
    grid_a[7][8] = 10.0;
    grid_a[8][7] = 10.0;
    grid_a[8][8] = 10.0;

    let dt = 0.1;
    let diffusion_rate = 1;
    let steps = 100;
    for i in 0..steps {
        println!("{}", i);
    }
}
// // use glm::Vec2;
// use wasm_bindgen::prelude::*;

// #[wasm_bindgen]
// pub fn greet(name: &str) -> String {
//     format!("Hello from Rust, {}!", name)
// }

// fn cooling_ode(_t: f64, y: f64) -> f64 {
//     -0.5 * y
// }

// pub fn solve_euler(y_0: f64, t_0: f64, t_end: f64, dt: f64) -> Vec<(f64, f64)> {
//     let mut t = t_0;
//     let mut y = y_0;

//     let mut hist = Vec::new();
//     hist.push((t, y));

//     while t < t_end {
//         let c_slope = cooling_ode(t, y);
//         y += c_slope * dt;
//         t += dt;
//         hist.push((t, y));
//     }
//     hist
// }

// fn main() {
//     let res = solve_euler(100.0, 0.0, 10.0, 1.0);
//     for (t, y) in res {
//         println!("t: {:.4}, y: {:.4}", t, y);
//     }
// }

// // #[wasm_bindgen]
// // pub struct EulerSolver {
// //     dt: f64,
// // }

// // #[wasm_bindgen]
// // impl EulerSolver {
// //     #[wasm_bindgen(constructor)]
// //     pub fn new(dt: f64) -> EulerSolver {
// //         EulerSolver { dt }
// //     }
// //     pub fn solve(&self, t0: f64, y0: f64, t_max: f64, dydt: &Fn) -> Vec<(f64, f64)> {
// //         let mut t = t0;
// //         let mut y = y0;
// //     }
// // }

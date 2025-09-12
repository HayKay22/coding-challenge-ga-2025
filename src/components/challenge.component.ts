/**
 * @overview Service to find the neighborhood of x coordinate(s) at a distance of n.
 * @return
 *
 * Test Cases:
 * 1. Default Requirements:
 *      - returns numeric value of calculated neighborhood distance for 0+ positive center points
 *      - maps: corner center point(s), point with distance value = 0, points with n > max(w,h),
 *              points with max(x,y) > max(w,h)
 *      - excludes overlapping cells from final distance output
 *      - excludes cells outside of grid bounds
 *      - excludes cells with negative value coordinates
 *      - excludes duplicates of positive center points
 *      - handles empty distance
 *      - handles abnormal and invalid grid dimensions
 *      - handles negative distance value
 *      - runtime averages seconds e-9 for provided examples, seconds e-8 for grid 100x100 with 10 central points &
 *        distance = 10, and seconds e-6 for grid 1000x1000 with 100 central points and distance = 50
 * 2. Debugging Visualization:
 *      - Logs visual representation of grid in console
 * Considerations:
 * 1. Adaptive grid scaling with neighborhood re-clustering -- if needed for load-balancing, neighborhoods can be
 *    subdivided by inserting new central points & remapping the distance:
 *      - improve processing time for large datasets
 *      - ensure runoff points are easily callable for view changes and analysis
 *      - anticipate enhancements to distance calculation in cases that may require additional distance formulas
 *        (e.g., Haversine for spherical distance calculation for geographic mapping)
 */

import {Component, OnInit} from "@angular/core";
import {NgClass} from "@angular/common";

interface Points {
    points: [number, number][];
}

interface ManhattanDistanceInputs {
    x: number;
    y: number;
    n: number;
    positivePoints: Points["points"];
}

// Returning runtime for purpose of challenge only
interface ManhattanDistanceOutput {
    distance: number;
    runtime: string;
    grid: any;
}

const defaultValues: ManhattanDistanceInputs = {
    x: 10,
    y: 10,
    n: 3,
    positivePoints: [[5, 5]]
};

@Component({
    selector: 'app-challenge',
    standalone: true,
    templateUrl: './challenge.component.html',
    styleUrls: ['./challenge.component.scss'],
    imports: [NgClass]
})
export class ChallengeComponent implements OnInit {
    distance?: any;
    grid: any;
    constructor() {
    }

    ngOnInit() {
        this.getDistance();

    }

    /* Note: I would typically implement & manage data streams through the use of Subjects, Behavior Subjects,
    * Event Emitters, Observables, and Subscribers.
    * For the purposes of this challenge, I chose to go with the simplest solution.
    * */

    getDistance(): any {
        try {
            const mdResponse = this.manhattanDistance(
                defaultValues.x,
                defaultValues.y,
                defaultValues.n,
                defaultValues.positivePoints
            );
            console.log(
                'Manhattan Distance Output:', mdResponse
            );
            this.distance = mdResponse.distance;
            this.grid = mdResponse.grid.map((row:any) =>
                row.trim().split(/\s+/).filter((cell:any) => cell.length > 0));
            console.log(this.grid)
            return mdResponse;
        } catch {
            console.error(`Error: Invalid grid parameters \nendtime: ${Date.now()}`);
        }
    }

    // Using static methods to enable single-file execution
    manhattanDistance(colXCount: number, colYCount: number, n: number, positivePointArray: [number, number][]): ManhattanDistanceOutput {
        const starttime: number = Date.now();
        let endtime: number;
        let totalRuntime: string;

        console.log('starttime: ', starttime);

        if (Math.sign(colXCount) < 0 || Math.sign(colYCount) < 0 || (colXCount === 0 && colYCount === 0) || n < 0) {
            endtime = Date.now();
            totalRuntime = `${((endtime - starttime) / 1000000)}ms`;
            throw new Error('Invalid grid parameters');
        } else {

            const neighborhoodGrid = this.createGrid(defaultValues.x, defaultValues.y);
            // Store as set with string type to ensure handling of duplicates for cases with multiple positivePoint arrays
            let neighborPoints: Set<string> = new Set();
            for (let i = 0; i < positivePointArray.length; i++) {
                for (let j = -n; j <= n; j++) {
                    for (let k = -n; k <= n; k++) {
                        const manhattanDistance: boolean = Math.abs(k) + Math.abs(j) <= n;
                        const [coordY, coordX]: [number, number] = [j + positivePointArray[i][0], k + positivePointArray[i][1]];

                        if (manhattanDistance && coordX < colXCount && coordX >= 0 && coordY < colYCount && coordY >= 0) {
                            neighborPoints.add(`${coordX},${coordY}`);
                        }
                    }
                }
            }

            console.log('Neighborhood Points: ', neighborPoints.values(), 'Neighborhood Distance: ', neighborPoints.size);

            neighborPoints.forEach(neighborPoint => {
                this.plotPoint(
                    neighborhoodGrid,
                    Number(neighborPoint.split(',')[1]),
                    Number(neighborPoint.split(',')[0]),
                    ' + '
                );
            });

            this.printGrid(neighborhoodGrid);

            endtime = Date.now();
            totalRuntime = `${((endtime - starttime) / 1000000)}ms`;
            console.log('endtime: ', endtime);
            console.log('total runtime: ', totalRuntime);
            return {distance: neighborPoints.size, runtime: totalRuntime, grid: this.drawGrid(neighborhoodGrid)};
        }
    }


    createGrid(width: number, height: number) {
        const grid: any[] = Array(Math.abs(height)).fill('').map(() => Array(Math.abs(width)).fill(' \u00B7 '));
        return grid;
    }

    plotPoint(grid: Array<any>, x: number, y: number, char: any) {
        if (y >= 0 && y < grid.length && x >= 0 && x < grid[y].length) {
            const point: [number, number] = [y, x];
            if (this.findPointInPointsArray(defaultValues.positivePoints, point)) {
                grid[y][x] = ' X ';
            } else {
                grid[y][x] = char;
            }

        }
    }

    printGrid(grid: any) {
        for (let y = 0; y < grid.length; y++) {
            console.log(grid[y].join(' '));
        }
    }

    drawGrid(grid: any) {
        let gridExport = [];
        for (let y = 0; y < grid.length; y++) {
            gridExport.push(grid[y].join(' '));
        }
        return gridExport;
    }

    findPointInPointsArray(allPointsArr: number[][], point: [number, number]): boolean {
        return allPointsArr.some(([pointY, pointX]: number[]): boolean => pointY === point[0] && pointX === point[1]);
    }

}




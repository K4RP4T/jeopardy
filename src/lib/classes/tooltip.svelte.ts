export type Placement = 'top' | 'right' | 'bottom' | 'left';

export interface Position {
    tooltip: {
        top: number;
        left: number;
        placement: Placement;
    };
    arrow: {
        top: number;
        left: number;
    };
}
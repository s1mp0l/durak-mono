import { ComponentType, ExoticComponent, NamedExoticComponent } from "react";

type TComponent<P = {}> = ComponentType<P> | ExoticComponent<P>
type TNamedComponent<P = {}> = ComponentType<P> | NamedExoticComponent<P>

export type { TComponent, TNamedComponent };

import { useContext } from 'react';
import { TrafficLightsContext } from './TrafficLightsContext.jsx';

export function useTrafficLights() {
    return useContext(TrafficLightsContext);
}

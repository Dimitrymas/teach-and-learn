import {Map, Marker} from "@vis.gl/react-google-maps";
import {FC} from "react";

interface LocationMapProps {
    location: number[]
}

export const LocationMap: FC<LocationMapProps> = ({location}: LocationMapProps) => {


    return <Map
        className="rounded-2xl overflow-hidden h-full relative"
        defaultCenter={{
            lng: location[0],
            lat: location[1]
        }}
        draggableCursor={"crosshair"}
        defaultZoom={location ? 13 : 7}
        disableDefaultUI={true}
        streetViewControl={false}
        mapTypeControl={false}
    >
        {location &&
            <>
                <Marker
                    position={{
                        lng: location[0],
                        lat: location[1]
                    }}
                    title="Your location"
                />
            </>
        }
    </Map>

}
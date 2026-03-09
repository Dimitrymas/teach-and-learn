import {InputMaybe} from "@/api";
import {StepFormNavigator} from "@/components/StepFormNavigator.tsx";
import {Button} from "@/components/ui/button.tsx";
import {Map, MapMouseEvent, Marker} from "@vis.gl/react-google-maps";
import {FC, FormEvent, useState} from "react";

export interface IMapSubmitArgs {
    location: InputMaybe<number[]> | undefined
}

interface MapRegisterFormProps {
    onSubmit: (args: IMapSubmitArgs) => void;
    defaultValues?: IMapSubmitArgs;
    onGoBack: () => void;
}


export const MapRegisterForm: FC<MapRegisterFormProps> = ({onSubmit, onGoBack, defaultValues}) => {
    const [form, setForm] = useState<IMapSubmitArgs>(defaultValues || {
        location: null
    });

    const handleClick = (e: MapMouseEvent) => {
        const {lng, lat} = e.detail.latLng as google.maps.LatLngLiteral;

        setForm({
            location: [lng, lat]
        });
    };

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        onSubmit(form);
    }

    const handleClearMap = () => {
        setForm({
            location: null
        })
    }

    return (
        <form className="space-y-4" onSubmit={handleSubmit}>
            <div className={"space-y-0"}>
                <h1 className="text-lg font-bold">Where are you? (not required)</h1>
                <Map
                    className="rounded-2xl overflow-hidden h-[400px] relative"
                    defaultCenter={form.location ? {
                        lng: form.location[0],
                        lat: form.location[1]
                    } : {
                        lng: 21.04,
                        lat: 43.75,
                    }}
                    draggableCursor={"crosshair"}
                    defaultZoom={form.location ? 13 : 7}
                    disableDefaultUI={true}
                    streetViewControl={false}
                    mapTypeControl={false}
                    onClick={handleClick}
                >
                    {form.location &&
                        <>
                            <Button variant={"outline"} onClick={handleClearMap} className="absolute top-4 right-4">
                                Clear
                            </Button>
                            <Marker
                                position={{
                                    lng: form.location[0],
                                    lat: form.location[1]
                                }}
                                title="Your location"
                            />
                        </>
                    }
                </Map>
            </div>

            <StepFormNavigator continueText="Next" onGoBack={onGoBack}/>
        </form>
    );
};

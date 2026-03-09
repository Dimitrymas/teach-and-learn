import {InputMaybe} from "@/api";
import {StepFormNavigator} from "@/components/StepFormNavigator.tsx";
import {Button} from "@/components/ui/button.tsx";
import {Label} from "@/components/ui/label.tsx";
import {Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue} from "@/components/ui/select.tsx";
import {cn} from "@/lib/utils.ts";
import {Map, MapMouseEvent, Marker} from "@vis.gl/react-google-maps";
import {FC, FormEvent, useState} from "react";
import {toast} from "react-hot-toast";

export interface ITypeCreateRequestStepSubmit {
    location: InputMaybe<number[]> | undefined
    online: boolean
}

export interface TypeCreateRequestStepProps {
    defaultValues?: ITypeCreateRequestStepSubmit
    onSubmit: (data: ITypeCreateRequestStepSubmit) => void
    onGoBack: () => void
}


export const TypeCreateRequestStep: FC<TypeCreateRequestStepProps> = (
    {onSubmit, defaultValues, onGoBack}: TypeCreateRequestStepProps
) => {
    const [form, setForm] = useState<ITypeCreateRequestStepSubmit>(defaultValues || {
        location: null,
        online: true
    })

    const handleTypeChange = (value: string) => {
        const online = value === "online"

        setForm({
            location: online ? null : form.location,
            online
        })
    }

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault()
        console.log(form)
        if (!form.location && !form.online) {
            toast.error("Please select a location for offline lesson")
        } else {
            onSubmit(form)
        }

    }

    const handleClearMap = () => {
        setForm({
            ...form,
            location: null
        })
    }

    const handleLocationChange = (e: MapMouseEvent) => {
        const {lng, lat} = e.detail.latLng as google.maps.LatLngLiteral

        setForm({
            ...form,
            location: [lng, lat]
        })
    }

    console.log(form)

    return (
        <form onSubmit={handleSubmit} className={"space-y-4"}>
            <div className={"space-y-1"}>
                <Label>Select lesson type</Label>
                <Select defaultValue={form.online ? "online" : "offline"} onValueChange={handleTypeChange}>
                    <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Select a type"/>
                    </SelectTrigger>
                    <SelectContent>
                        <SelectGroup>
                            <SelectItem value={"online"}>Online lesson</SelectItem>
                            <SelectItem value={"offline"}>Offline lesson</SelectItem>
                        </SelectGroup>
                    </SelectContent>
                </Select>
            </div>
            {
                !form.online && (
                    <div className={"space-y-1"}>
                        <Label>Location</Label>

                        <Map
                            className={cn("rounded-xl overflow-hidden h-[300px] relative")}
                            defaultCenter={
                                {
                                    lng: 20.5,
                                    lat: 45
                                }
                            }
                            draggableCursor={"crosshair"}
                            onClick={handleLocationChange}
                            defaultZoom={7}
                            controlled={false}
                            disableDefaultUI={true}
                            streetViewControl={false}
                            mapTypeControl={false}
                        >
                            {
                                form.location && (
                                    <>
                                        <Button variant={"outline"} onClick={handleClearMap} className="absolute top-4 right-4">
                                            Clear
                                        </Button>
                                        <Marker
                                            position={{
                                                lng: form.location[0],
                                                lat: form.location[1],
                                            }}
                                            title="User location"
                                        />
                                    </>

                                )
                            }
                        </Map>
                    </div>
                )
            }
            <StepFormNavigator onGoBack={onGoBack} continueText="Finish"/>
        </form>
    )
}

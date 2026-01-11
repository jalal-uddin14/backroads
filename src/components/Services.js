import { services } from "../data";
import Service from "./Service";
import Title from "./Title";

const Services = () => {
    return (
        <section class="section services" id="services">
            <Title title="our" subtitle="services" />
            <div class="section-center services-center">
                { services.map((service) => {
                    return (
                        <Service service={service} />
                    );
                })}
            </div>
        </section>
    );
};

export default Services;
import {
    BooleanField,
    booleanField,
    booleanFieldProps,
} from "@web/views/fields/boolean/boolean_field";
import {t, useProps} from "@odoo/owl";
import {registry} from "@web/core/registry";

export class BooleanButton extends BooleanField {
    static template = "product_configurator.BooleanButtonField";
    props = useProps({
        ...booleanFieldProps,
        activeString: t.string(),
        inactiveString: t.string().optional(),
    });

    get text() {
        return this.state.value ? this.props.activeString : this.props.inactiveString;
    }

    get hover() {
        return this.state.value ? this.props.inactiveString : this.props.activeString;
    }

    get valueColor() {
        return this.state.value ? "text-success" : "text-danger";
    }

    get hoverColor() {
        return this.state.value ? "text-danger" : "text-success";
    }
}

export const BooleanButtonField = {
    ...booleanField,
    component: BooleanButton,
    extractProps: ({options}) => {
        return {
            activeString: options.active,
            inactiveString: options.inactive,
        };
    },
};

// Register the field component
registry.category("fields").add("boolean_button", BooleanButtonField);

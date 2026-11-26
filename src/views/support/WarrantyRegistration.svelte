<script lang="ts">
    import Input from "@/components/forms/Input.svelte";
    import PhoneInput from "@/components/forms/PhoneInput.svelte";
    import Select from "@/components/forms/Select.svelte";
    import SearchableSelect from "@/components/forms/SearchableSelect.svelte";
    import DatePicker from "@/components/forms/DatePicker.svelte";
    import Checkbox from "@/components/forms/Checkbox.svelte";
    import MainButton from "@/components/buttons/MainButton.svelte";
    import { PORTALS_LIVE } from "@/lib/site";
    import AlertMessage from "@/components/AlertMessage.svelte";
    import { COUNTRY_OPTIONS, PRODUCT_OPTIONS, ROUTES, INSTALLERS, INSTALLER_OPTIONS, getInstallerOptions } from "@/lib/site";
    import AlertMessageModal from "@/components/AlertMessageModal.svelte";

    export let activeTab: string;

    function changeTab() {
        activeTab = "tab-verification"; // This will automatically update the parent!
    }

    let warrantyRegistrationModal:AlertMessageModal;

    // View state: "form" | "alert"
    let viewState: "form" | "alert" = "form";
    let alertTitle = "Record Not Found";
    let alertMessage = "Please ensure the entered details are correct.";

    // Form field states
    let product_model = "";
    let customerName = "";
    let email = "";
    let phoneCountry = "us";
    let dialCode = "+1";
    let customerPhone = "";
    let installerCountry = "";
    let installerCity = "";
    let installer = "";
    let carBrand = "";
    let carModel = "";
    let chasisNumber = "";
    let productRollId = "";
    let applicationDate = "";
    let termsAccepted = false;

    // Figma input specs (Activate Your Warranty form)
    const fieldLabelClass = "mb-3.5 md:mb-3.5 text-sm leading-3.5 font-semibold text-pf-black";
    const fieldInputClass = "h-12.5 py-0 px-3.75 rounded-[3px] border-[1.4px] text-sm font-medium placeholder:text-pf-black/40";

    // Installer list narrowed by selected country/city (from INSTALLERS in site.ts)
    // When Country/City were autofilled from the installer, keep showing every installer
    // so the user can freely switch to another one.
    let locationAutofilled = false;
    $: installerOptions = locationAutofilled
        ? getInstallerOptions()
        : getInstallerOptions(installerCountry, installerCity);
    // Clear a selected installer that's no longer in the narrowed list
    $: if (installer && !installerOptions.some((o) => o.value === installer)) installer = "";

    // City options for the selected country (from INSTALLERS keys)
    const toLabel = (key: string) => key.replace(/[-_]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
    $: cityOptions = Object.keys((INSTALLERS as Record<string, Record<string, unknown>>)[installerCountry] ?? {}).map(
        (key) => ({ label: toLabel(key), value: key }),
    );

    // Clear a city that doesn't belong to the selected country
    $: if (installerCity && !cityOptions.some((o) => o.value === installerCity)) installerCity = "";

    // Autofill Country, City and phone country code from the selected installer
    function handleInstallerChange() {
        delete errors.installer;
        const selected = INSTALLER_OPTIONS.find((o) => o.value === installer);
        if (!selected) {
            // Installer cleared -> reset location so all installers are listed again
            installerCountry = "";
            installerCity = "";
            locationAutofilled = false;
            errors = errors;
            return;
        }
        locationAutofilled = true;
        installerCountry = selected.country;
        installerCity = selected.city;
        phoneCountry = selected.country;
        delete errors.installerCountry;
        delete errors.installerCity;
        errors = errors;
    }

    // Error state dictionary
    let errors: Record<string, string> = {};

    function handleSubmit() {
        if (!PORTALS_LIVE) return;
        errors = {}; // Reset errors


        if (!product_model) errors.product_model = "Please select a product.";
        if (!customerName) errors.customerName = "This field is required.";

        if (!email) {
            errors.email = "This field is required.";
        } else {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                errors.email = "Please enter a valid email address.";
            }
        }

        if (!customerPhone) {
            errors.customerPhone = "This field is required.";
        } else {
            const phoneRegex = /^[0-9]{6,14}$/;
            if (!phoneRegex.test(customerPhone.replace(/[\s-]/g, ""))) {
                errors.customerPhone = "Please enter a valid mobile number.";
            }
        }

        if (!installerCountry) errors.installerCountry = "This field is required.";
        if (!installerCity) errors.installerCity = "This field is required.";
        if (!installer) errors.installer = "This field is required.";
        if (!carBrand) errors.carBrand = "This field is required.";
        if (!carModel) errors.carModel = "This field is required.";
        if (!chasisNumber) errors.chasisNumber = "This field is required.";
        if (!productRollId) errors.productRollId = "This field is required.";
        if (!applicationDate) errors.applicationDate = "This field is required.";
        if (!termsAccepted) errors.terms = "You must accept the terms and conditions.";

        if (Object.keys(errors).length === 0) {
            // Demo conditions (Warranty Number field was removed per Figma, so Product Roll ID drives these)

            if (productRollId === "112233445566") {
                alertTitle = "Warranty Already Registered";
                alertMessage = "This product warranty has already been registered. Please verify your details.";
                viewState = "alert";
            } else if(productRollId === "123456"){
                // Display Modal
                warrantyRegistrationModal.showModal()
            } else {
                alertTitle = "Record Not Found";
                alertMessage = "Please ensure the entered details are correct.";

                viewState = "alert";
            }

        }
    }

    function handleReset() {
        viewState = "form";
        productRollId = ""; // Clear roll ID so they can try again smoothly
    }
</script>

<div
    id="tab-registration"
    class="tab-panel relative bg-pf-ghost-white/50 rounded-lg px-4 py-8 sm:px-8 md:px-10 md:py-18.5 lg:px-15"
>
    {#if viewState === "form"}
        <h3 class="font-pf-galano-grotesque mb-8 text-xl font-bold tracking-[2%] capitalize md:mb-15 md:text-2xl">
            Activate your Warranty
        </h3>

        <form on:submit|preventDefault={handleSubmit} class="warranty-registration-form font-pf-galano-grotesque mt-10" novalidate>
            <div class="flex flex-col gap-6 lg:flex-row lg:gap-15">
                <!-- Left Column -->
                <div class="flex flex-1 flex-col gap-6">
                    <Input
                        labelClass={fieldLabelClass}
                        inputClass={fieldInputClass}
                        label="Customer Name"
                        placeholder="Full Name"
                        id="customer-name"
                        name="customer-name"
                        bind:value={customerName}
                        error={errors.customerName}
                        on:input={() => delete errors.customerName}
                    />
                      <SearchableSelect
                        labelClass={fieldLabelClass}
                        inputClass={`${fieldInputClass} pr-11`}
                        iconClass="text-pf-navy-dark"
                        options={installerOptions}
                        label="Installer"
                        placeholder="Select Studio"
                        id="installer"
                        name="installer"
                        bind:value={installer}
                        error={errors.installer}
                        on:change={handleInstallerChange}
                    />
                    <SearchableSelect
                        labelClass={fieldLabelClass}
                        inputClass={`${fieldInputClass} pr-11`}
                        iconClass="text-pf-navy-dark"
                        label="Country"
                        placeholder="Select Country"
                        id="installer-country"
                        name="installer-country"
                        options={COUNTRY_OPTIONS}
                        bind:value={installerCountry}
                        error={errors.installerCountry}
                        on:change={() => { delete errors.installerCountry; locationAutofilled = false; }}
                    />
                    <SearchableSelect
                        labelClass={fieldLabelClass}
                        inputClass={`${fieldInputClass} pr-11`}
                        iconClass="text-pf-navy-dark"
                        label="City"
                        placeholder="Select City"
                        id="installer-city"
                        name="installer-city"
                        options={cityOptions}
                        bind:value={installerCity}
                        error={errors.installerCity}
                        on:change={() => { delete errors.installerCity; locationAutofilled = false; }}
                    />

                    <PhoneInput
                        label="Mobile Number"
                        id="customer-phone"
                        name="customer-phone"
                        labelClass={fieldLabelClass}
                        inputClass="h-12.5 rounded-[3px] border-[1.4px]"
                        bind:value={customerPhone}
                        bind:country={phoneCountry}
                        bind:dialCode
                        error={errors.customerPhone}
                        on:input={() => delete errors.customerPhone}
                    />
                    <Input
                        labelClass={fieldLabelClass}
                        inputClass={fieldInputClass}
                        label="Email"
                        placeholder="Customer Email Address"
                        id="customer-email"
                        name="customer-email"
                        type="email"
                        bind:value={email}
                        error={errors.email}
                        on:input={() => delete errors.email}
                    />
                </div>

                <!-- Right Column -->
                <div class="flex flex-1 flex-col gap-6">
                    <Select
                        labelClass={fieldLabelClass}
                        label="Select Product"
                        placeholder="Select Product"
                        id="product-model"
                        name="product-model"
                        options={PRODUCT_OPTIONS}
                        bind:value={product_model}
                        error={errors.product_model}
                    />
                    <Input
                        labelClass={fieldLabelClass}
                        inputClass={fieldInputClass}
                        label="Car Brand"
                        placeholder="Car Brand"
                        id="car-brand"
                        name="car-brand"
                        bind:value={carBrand}
                        error={errors.carBrand}
                        on:input={() => delete errors.carBrand}
                    />
                    <Input
                        labelClass={fieldLabelClass}
                        inputClass={fieldInputClass}
                        label="Car Model"
                        placeholder="Car Model"
                        id="car-model"
                        name="car-model"
                        type="text"
                        bind:value={carModel}
                        error={errors.carModel}
                        on:input={() => delete errors.carModel}
                    />
                    <Input
                        labelClass={fieldLabelClass}
                        inputClass={fieldInputClass}
                        label="Chassis / Registration Number"
                        placeholder="Chassis / Registration Number"
                        id="chasis-number"
                        name="chasis-number"
                        bind:value={chasisNumber}
                        error={errors.chasisNumber}
                        on:input={() => delete errors.chasisNumber}
                    />
                    <Input
                        labelClass={fieldLabelClass}
                        inputClass={fieldInputClass}
                        label="Product Roll ID"
                        placeholder="Enter ID mentioned on PPF roll"
                        id="product-roll-id"
                        name="product-roll-id"
                        bind:value={productRollId}
                        error={errors.productRollId}
                        on:input={() => delete errors.productRollId}
                    />
                    <DatePicker
                        labelClass={fieldLabelClass}
                        inputClass={fieldInputClass}
                        label="Date of Application"
                        placeholder="Select date when the PPF was applied"
                        id="application-date"
                        name="application-date"
                        bind:value={applicationDate}
                        error={errors.applicationDate}
                    />
                </div>
            </div>

            <!-- Checkbox -->
            <Checkbox
                containerClass="mb-8 md:mb-15 mt-4"
                id="vehicle3"
                name="vehicle3"
                value="Accepted"
                bind:checked={termsAccepted}
                error={errors.terms}
            >
                <span>
                    I agree with the Proforce Warranty{" "}
                    <a
                        href={ROUTES.TERMS.href}
                        aria-label={ROUTES.TERMS.name}
                        class="text-pf-navy-dark font-semibold underline whitespace-nowrap"
                    >
                        Terms and Conditions.
                    </a>
                </span>
            </Checkbox>

            <!-- Submit Button -->
            <MainButton
                label="Submit for Registration"
                htmlType="submit"
                type="button"
                disabled={!PORTALS_LIVE}
                className="bg-pf-navy hover:text-pf-navy border-pf-navy mx-auto flex max-w-95 justify-center px-5 py-3.5 text-xs font-semibold tracking-[1%] transition-colors duration-200 hover:bg-transparent sm:w-4/5 md:px-4 md:py-4 md:text-sm"
            />
        </form>
    {:else}
        <AlertMessage
            title={alertTitle}
            type="error"
            message={alertMessage}
        >
            <svelte:fragment slot="action">
            {#if alertTitle === "Warranty Already Registered"}

                <MainButton
                    label="Verify Warranty"
                    on:click={changeTab}
                    className="bg-pf-navy hover:text-pf-navy border-pf-navy mx-auto flex max-w-62.5 justify-center px-5 py-3.5 text-xs font-semibold tracking-[1%] transition-colors duration-200 hover:bg-transparent sm:w-4/5 md:px-4 md:py-4 md:text-sm mt-10"
                />
            {:else}
                <MainButton
                    label="Try Again"
                    on:click={handleReset}
                    className="bg-pf-navy hover:text-pf-navy border-pf-navy mx-auto flex max-w-62.5 justify-center px-5 py-3.5 text-xs font-semibold tracking-[1%] transition-colors duration-200 hover:bg-transparent sm:w-4/5 md:px-4 md:py-4 md:text-sm mt-10"
                />
            {/if}
            </svelte:fragment>
        </AlertMessage>
        <!-- Registration Success Modal -->
        {/if}
    <AlertMessageModal
        bind:this={warrantyRegistrationModal}
        id="warranty-registration-success-modal"
        type="success"
        title="Request Submitted"
        message="We have received your warranty registration request. Our team will review your details and contact you via email."
    >
     <svelte:fragment slot="actions">
         <MainButton
        onclick={() => { warrantyRegistrationModal.closeModal(); }}
        label="Done"
        htmlType="button"
        type="button"
        className="bg-pf-navy hover:text-pf-navy border-pf-navy mx-auto flex max-w-95 justify-center px-5 py-3.5 text-xs font-semibold tracking-[1%] transition-colors duration-200 hover:bg-transparent sm:w-4/5 md:px-4 md:py-4 md:text-sm mt-21.5"
    />
    </svelte:fragment>
    </AlertMessageModal>
</div>

<style>
    /* Figma specs for selects in this form only (Select.svelte left untouched) */
    :global(.warranty-registration-form .custom-slim-wrapper .ss-main) {
        min-height: 50px !important;
        height: 50px !important;
        padding: 0 15px !important;
        border: 1.4px solid rgba(33, 49, 77, 0.3) !important;
        border-radius: 3px !important;
    }
    :global(.warranty-registration-form .custom-slim-wrapper.has-error .ss-main) {
        border-color: #ef4444 !important;
    }
    :global(.warranty-registration-form .custom-slim-wrapper .ss-placeholder),
    :global(.warranty-registration-form .custom-slim-wrapper .ss-single) {
        font-size: 0.875rem !important;
        font-weight: 500 !important;
    }
    :global(.warranty-registration-form .custom-slim-wrapper .ss-placeholder) {
        color: rgba(6, 10, 20, 0.4) !important;
    }
    :global(.warranty-registration-form .custom-slim-wrapper .ss-single) {
        color: #060a14 !important;
    }
    :global(.warranty-registration-form .custom-slim-wrapper .ss-main .ss-arrow) {
        width: 14px !important;
        height: 14px !important;
        margin: 0 !important;
    }
    :global(.warranty-registration-form .custom-slim-wrapper .ss-main .ss-arrow path) {
        stroke: #0d1833 !important;
    }

    /* Figma has no calendar icon on Date of Application */
    :global(.warranty-registration-form input#application-date + div) {
        display: none;
    }
    :global(.warranty-registration-form input#application-date) {
        padding-right: 15px;
    }
</style>

<script lang="ts">
    import Input from "@/components/forms/Input.svelte";
    import MainButton from "@/components/buttons/MainButton.svelte";
    import { PORTALS_LIVE } from "@/lib/site";
    import AlertMessage from "@/components/AlertMessage.svelte";
    import { twMerge } from "tailwind-merge";
    import ContactModal from "./ContactModal.svelte";

    // View state: "form" | "success" | "error"
    let viewState: "form" | "result" = "form";
    let alertTitle = "";
    let alertType: "success" | "error" = "success";

    // Form field states
    let productRollId = "";

    // Error state dictionary
    let errors: Record<string, string> = {};

    // Mock verified data details
    let verifiedData = {
        product: "Proforce Phantom +",
        warrantyStatus: "ACTIVE",
        installer: "AMMO NYC",
        carBrand: "Land Rover",
        applicationDate: "30/04/2026",
        carModel: "Range Rover Sport",
        validUntil: "30/04/2032",
        chasisNumber: "4NUDS13S352703901"
    };

    function handleSubmit() {
        if (!PORTALS_LIVE) return;
        errors = {}; // Reset errors

        if (!productRollId) errors.productRollId = "This field is required.";

        if (Object.keys(errors).length === 0) {
            // Check for a sample test condition (e.g., matching the sample number)
            if (productRollId === "11223344556") {
                // Example of invalid/already registered or not found scenario during verification
                alertTitle = "Record Not Found";
                alertType = "error";
            } else {
                alertTitle = "Warranty Verified";
                alertType = "success";
                verifiedData.warrantyStatus = "ACTIVE";
            }

            viewState = "result";
        }
    }

    function handleReset() {
        viewState = "form";
        productRollId = "";
    }
</script>

<div
    id="tab-verification"
    style="display: none; opacity: 0;"
    class="tab-panel bg-pf-ghost-white/50 rounded-lg px-4 py-8 sm:px-8 md:px-10 md:py-18.5 lg:px-15"
>
    {#if viewState === "form"}
        <div class="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between lg:gap-15">
            <form on:submit|preventDefault={handleSubmit} class="font-pf-galano-grotesque w-full lg:max-w-120" novalidate>
                <h3 class="mb-8 md:mb-12.5 text-xl md:text-2xl font-bold tracking-[2%] capitalize">
                    Verify Warranty
                </h3>
                <Input
                    label="Product Roll ID"
                    placeholder="Enter ID mentioned on PPF roll"
                    id="product-roll-id"
                    name="product-roll-id"
                    bind:value={productRollId}
                    error={errors.productRollId}
                    on:input={() => delete errors.productRollId}
                />

                <MainButton type="button"
                    disabled={!PORTALS_LIVE}
                    label="Verify"
                    htmlType="submit"
                    className="bg-pf-navy hover:text-pf-navy border-pf-navy flex justify-center px-5 py-3.5 text-xs font-semibold tracking-[1%] transition-colors duration-200 hover:bg-transparent sm:w-4/5 md:max-w-62.5 md:px-4 md:py-4 md:text-sm mt-10 md:mt-12.5"
                />
            </form>

            <aside class="font-pf-galano-grotesque relative w-full rounded-3xl md:rounded-[40px] bg-[#F1F4F8] px-6 py-8 md:px-7.5 md:py-10 lg:max-w-100">
                <svg class="absolute top-6 right-6 md:top-7.5 md:right-5.5 size-5 text-pf-black/60" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 11v6" stroke-linecap="round" />
                    <circle cx="12" cy="7.5" r="0.75" fill="currentColor" stroke="none" />
                </svg>
                <h4 class="mb-4 text-sm md:text-base font-bold uppercase tracking-[8%] text-pf-black/60">
                    Authenticity Check
                </h4>
                <p class="text-sm font-medium leading-relaxed md:leading-[1.9] text-pf-black/60">
                    Please verify the Roll ID is same on the product and warranty certificate before and after
                    installation to ensure warranty coverage.
                </p>
            </aside>
        </div>
    {:else}
        <AlertMessage title={alertTitle} type={alertType}>
            <svelte:fragment slot="action">
                {#if alertType === "success"}
                    <div class="border-y border-y-pf-navy/20 w-full">
                        <div class="font-pf-galano-grotesque text-sm md:text-lg font-medium text-pf-black/60 py-12.5 px-0 md:px-12 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-10 mx-auto">
                            <h6>Product</h6>
                            <p class="font-semibold text-pf-black">{verifiedData.product}</p>
                            <h6>Warranty Status</h6>
                             <div class="max-w-22.5 max-h-7 flex items-center justify-center px-6.25 py-[9.5px] rounded-[9px] text-center bg-pf-yellow">

                                          <p class="font-semibold text-pf-black text-sm">{verifiedData.warrantyStatus}</p>
                                    </div>

                            <h6>Installer</h6>
                            <p class="font-semibold text-pf-black">{verifiedData.installer}</p>
                            <h6>Car Brand</h6>
                            <p class="font-semibold text-pf-black">{verifiedData.carBrand}</p>

                            <h6>Date of Application</h6>
                            <p class="font-semibold text-pf-black">{verifiedData.applicationDate}</p>
                            <h6>Car Model</h6>
                            <p class="font-semibold text-pf-black">{verifiedData.carModel}</p>

                            <h6>Valid Until</h6>
                            <p class="font-semibold text-pf-black">{verifiedData.validUntil}</p>
                            <h6>Chasis Number</h6>
                            <p class="font-semibold text-pf-black">{verifiedData.chasisNumber}</p>
                        </div>
                    </div>
                    <div class="flex gap-4 sm:gap-7 flex-col sm:flex-row mt-10 justify-center items-center mx-auto w-full">
                        <MainButton
                            label="Download Certificate"
                            href=""
                            className="bg-pf-navy hover:text-pf-navy border-pf-navy flex md:max-w-62.5 justify-center px-5 py-3.5 text-xs font-semibold tracking-[1%] transition-colors duration-200 hover:bg-transparent sm:w-4/5 md:px-4 md:py-4 md:text-xs"
                        />
                        <MainButton
                            label="Email Certificate"
                            href=""
                            className="bg-transparent text-pf-navy hover:text-white hover:bg-pf-navy border-pf-navy flex md:max-w-62.5 justify-center px-5 py-3.5 text-xs font-semibold tracking-[1%] transition-colors duration-200 sm:w-4/5 md:px-4 md:py-4 md:text-xs"
                        />
                    </div>
                     <ContactModal>
                    <svelte:fragment slot="trigger">
             <p class="mt-4 md:mt-8 text-center font-medium font-pf-galano-grotesque text-pf-navy">
                        Need to update your details or transfer this warranty to a new owner? <button
                type="button"
                data-open-modal="contact-modal"
                class="text-pf-navy contact-btn hover:text-pf-yellow cursor-pointer font-bold"
            >Contact Us</button>
        </p>
                     </svelte:fragment>
                </ContactModal>
                {:else}
                    <div class="mt-4">
                        <p class="text-pf-black/70 mb-6 text-center">Please verify the Product Roll ID and try again.</p>
                        <MainButton
                            label="Try Again"
                            on:click={handleReset}
                            className="bg-pf-navy hover:text-pf-navy border-pf-navy mx-auto flex max-w-62.5 justify-center px-5 py-3.5 text-xs font-semibold tracking-[1%] transition-colors duration-200 hover:bg-transparent sm:w-4/5 md:px-4 md:py-4 md:text-sm"
                        />
                    </div>
                {/if}
            </svelte:fragment>
        </AlertMessage>
    {/if}
</div>
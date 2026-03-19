const { createApp } = Vue;
createApp({
    data() {
        return {
            auth: { email: null, token: null },
            items: [],
            searchQuery: '',
            selectedIndex: null,
            i18n : avrt.i18n.ukr,
            avrt : avrt,
            i18n_chosen : 'ukr',
            i18n_options : []
        }
    },
    computed: {
        filteredItems() {
            const q = this.searchQuery.toLowerCase();
            return this.items.filter(p => 
                p.name?.toLowerCase().includes(q) || p.code?.toLowerCase().includes(q)
            );
        },
        selectedItem() {
            return this.selectedIndex !== null ? this.items[this.selectedIndex] : null;
        }
    },
    async mounted() {
        let auth = avrt.commonAuthGateway();

        this.auth.email = auth.email
        this.auth.token = auth.token

        if(auth.i18n){
            this.i18n_chosen = auth.i18n 
            this.i18n = avrt.i18n[auth.i18n];
        }

        this.i18n_options = Object.keys(avrt.i18n)

        const res = await fetch(avrt.getDataURL);
        this.items = await res.json();
        this.items.forEach((p) => { p.inputMode = 'url'; })
    },
    methods: {
        addNewItem() {
            this.items.push({
                name: this.i18n.NAME,
                code: '',
                qty: 0,
                inputMode: 'url',
                url: ''
            });
            this.selectedIndex = this.items.length - 1;
        },
        selectItem(index) {
            this.selectedIndex = index;
        },
        handleFileChange(e) {
            const file = e.target.files[0];
            if (file) {
                this.selectedItem.file = file;
                this.selectedItem.needUpdate = true
                this.selectedItem.preview = URL.createObjectURL(file);
            }
        },
        handleURLChange(e){
            this.selectedItem.needUpdate = true
        },
        getImageSrc(p) {
            if (p.preview) return p.preview;
            if (p.url) return p.url;
            if (p.image) return avrt.imageURL + p.image;
            return this.imageURL + 'no_image.png';
        },
        removeItem() {
            if (confirm(this.i18n.Q_REMOVE_ITEM)) {
                this.items.splice(this.selectedIndex, 1);
                this.selectedIndex = null;
            }
        },
        async saveAll() {
            const formData = new FormData();
            const metaData = [];

            for (let p of this.items) {
                let filename = p.image ? p.image : "";
                if(p.needUpdate){
                    console.log("updating image for:", p.name)
                    let fileToUpload = p.file; // Use existing file if it exists

                    if (p.inputMode === 'url' && p.url) {
                        try {
                            const response = await fetch(p.url);
                            if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
                            
                            const blob = await response.blob();

                            filename = avrt.imageDir + p.code + '.' + p.url.slice(((p.url.lastIndexOf(".") - 1) >>> 0) + 2);
                            console.log(filename);
                            
                            // Convert Blob to File object
                            fileToUpload = new File([blob], filename, { type: blob.type });
                        } catch (e) {
                            console.error(`Failed to download image from ${p.url}:`, e);
                            alert(`Could not download image for ${p.name}. Check if the link is valid or blocked by CORS.`);
                            return; // Stop the save process if a download fails
                        }
                    } else {
                        filename = avrt.imageDir + p.code + '.' + p.file.name.slice(((p.file.name.lastIndexOf(".") - 1) >>> 0) + 2);
                        fileToUpload = new File(
                            [p.file], 
                            filename, 
                            { type: p.file.type, lastModified: p.file.lastModified }
                        );
                    }

                    formData.append('images', fileToUpload);
                }

                // Prepare the JSON metadata
                metaData.push({
                    name: p.name,
                    code: p.code,
                    qty: p.qty,
                    image: filename // Keep this if it already exists on server
                });
            }

            formData.append('items', JSON.stringify(metaData));

            try {
                const res = await fetch(avrt.uploadURL, {
                    method: 'POST',
                    body: formData
                });
                const msg = await res.text();
                console.log("response:", msg)
            } catch (err) {
                alert("Upload failed: " + err.message);
            }
        }
    }
}).mount('#app');

function setupPhotos(){
const photoPreview = document.getElementById("photo-preview"), photoConsent = document.getElementById("photo-consent"), consentItems = document.getElementById("photo-consent-items"), fileInput = document.getElementById("photo-file"), photoStatus = document.getElementById("photo-status");
let photos=[],photoConsents=[]; const maxPhotos=5,compressingPhotos=false;
  function renderConsent() {
    consentItems.replaceChildren();
    photoConsent.hidden = !photos.length;
    photoConsent.disabled = !photos.length;
    photoConsents.forEach((record, index) => {
      const group = document.createElement('fieldset');
      group.className = 'photo-consent-item';
      const legend = document.createElement('legend');
      legend.textContent = 'Photo ' + (index + 1);
      group.append(legend);
      const question = document.createElement('p');
      question.textContent = 'Does this photo contain any people?';
      group.append(question);
      const choices = document.createElement('div');
      choices.className = 'photo-people-choices';
      for (const answer of [true,false]) {
        const label = document.createElement('label');
        label.className = 'check-row';
        const input = document.createElement('input');
        input.type = 'radio'; input.name = 'photo-people-' + index; input.required = true;
        input.checked = record.contains_people === answer;
        input.addEventListener('change', () => {
          Object.assign(record, {contains_people:answer, consent_confirmed:false, consented_by:'', is_minor_in_photo:false, guardian_name:'', public_photo_allowed:false});
          renderConsent();
          consentItems.querySelectorAll('fieldset')[index]?.querySelector('input:checked')?.focus();
        });
        label.append(input, document.createTextNode(answer ? 'Yes' : 'No'));
        choices.append(label);
      }
      group.append(choices);
      const addCheck = (key, text, required=false, onChange) => {
        const label = document.createElement('label'); label.className='check-row';
        const input = document.createElement('input'); input.type='checkbox'; input.checked=!!record[key]; input.required=required;
        input.addEventListener('change',()=>{record[key]=input.checked; if(onChange) onChange();});
        label.append(input,document.createTextNode(text)); group.append(label);
      };
      const addText = (key, text) => {
        const label=document.createElement('label');label.className='form-field';label.textContent=text;
        const input=document.createElement('input');input.maxLength=120;input.required=true;input.value=record[key]||'';
        input.addEventListener('input',()=>{record[key]=input.value;});label.append(input);group.append(label);
      };
      if(record.contains_people === true) {
        addCheck('consent_confirmed','I received permission from the people shown or their parent/guardian.',true);
        addText('consented_by','Who gave permission?');
        addCheck('is_minor_in_photo','A child is visible in the photo.',false,()=>{if(!record.is_minor_in_photo)record.guardian_name='';renderConsent();});
        if(record.is_minor_in_photo) addText('guardian_name','Parent or guardian name');
        addCheck('public_photo_allowed','Permission was also given to publish this photo on the SR&C website.');
      } else if(record.contains_people === false) {
        const note=document.createElement('p');note.textContent='Personal consent is not required.';group.append(note);
        addCheck('public_photo_allowed','Allow this photo to be published after admin review.');
      }
      consentItems.append(group);
    });
  }

  function renderPhotoPreviews() {
    photoPreview.replaceChildren();

    photos.forEach((dataUrl, index) => {
      const item = document.createElement('li');
      const image = document.createElement('img');

      image.src = dataUrl;
      image.alt = `Preview of photo ${index + 1}`;

      const label = document.createElement("span"); label.textContent="Sample "+(index+1);

      const removeButton = document.createElement('button');
      removeButton.type = 'button';
      removeButton.className = 'button button-outline';
      removeButton.textContent = 'Remove';
      removeButton.disabled = compressingPhotos;
      removeButton.setAttribute(
        'aria-label', `Remove photo ${index + 1}`
      );

      removeButton.addEventListener('click', () => {
        if (compressingPhotos) return;

        photos = photos.filter((_, i) => i !== index);
        photoConsents.splice(index, 1);
        renderConsent();
        renderPhotoPreviews();
      });

      item.append(image, label, removeButton);
      photoPreview.append(item);
    });

    photoStatus.textContent =
      `${photos.length} of ${maxPhotos} photos added.`;

    fileInput.disabled =
      compressingPhotos || photos.length >= maxPhotos;
  }

fileInput.onchange=()=>{if(!fileInput.value || photos.length>=5)return;photos.push("images/map-sample-"+fileInput.value+".jpg");photoConsents.push({});fileInput.value="";renderConsent();renderPhotoPreviews()};
return ()=>photos.map((photo_url,i)=>({...photoConsents[i],photo_url,consent_state:photoConsents[i].contains_people?"confirmed":"not_required"}));
}

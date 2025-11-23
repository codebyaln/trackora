
const BASE_URL = "http://localhost:9000/auth-service";
const TRACKORA_BASE_URL = "http://localhost:8081/oauth/userinfo";
const TOKEN_ENDPOINT = "http://localhost:9000/auth-service/oauth2/token";
const INTROSPECTION_ENDPOINT = "http://localhost:9000/auth-service/oauth2/introspect";


const SECRET_KEY = "YourApp-Auth-Encryption-Key-12345";
const TOKEN_KEY = "encrypted_access_token";

function encryptData(data) {
    // CryptoJS.AES.encrypt will be available after including the CDN link
    const ciphertext = CryptoJS.AES.encrypt(data, SECRET_KEY).toString();
    return ciphertext;
}

function getDecryptedToken(key) {
    const encryptedData = localStorage.getItem(key);
    
    if (!encryptedData) {
        return null;
    }
    
    if (typeof CryptoJS === 'undefined') {
        console.error("CryptoJS library is required for decryption.");
        return null;
    }

    try {
        // Decrypt the data
        const bytes = CryptoJS.AES.decrypt(encryptedData, SECRET_KEY);
        // Convert the bytes to a UTF-8 string
        const plaintext = bytes.toString(CryptoJS.enc.Utf8);
        
        if (!plaintext) {
            console.error("Decryption resulted in an empty string. Key or data might be wrong.");
            return null;
        }
        
        return plaintext;
        
    } catch (error) {
        console.error("Failed to decrypt token:", error);
        return null;
    }
}

function saveEncryptedTokens(tokens) {
    if (!tokens || !tokens.access_token || !tokens.refresh_token) {
        console.error("Invalid token object provided.");
        return;
    }

    try {
        const encryptedAccessToken = encryptData(tokens.access_token);
        localStorage.setItem("eat", encryptedAccessToken);
        const encryptedRefreshToken = encryptData(tokens.refresh_token);
        localStorage.setItem("ert", encryptedRefreshToken);

    } catch (error) {
        console.error("Failed to encrypt and save tokens:", error);
    }
}

async function loginAndGetToken(username, password) {

    console.log(username, " ", password)

    const clientAuthHeader = 'Basic Y2xpZW50OnNlY3JldA==';

    const myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/x-www-form-urlencoded");
    myHeaders.append("Authorization", clientAuthHeader);

    const urlencoded = new URLSearchParams();
    urlencoded.append("grant_type", "password");
    urlencoded.append("scope", "openid profile");
    urlencoded.append("username", username);
    urlencoded.append("password", password);

    const requestOptions = {
        method: "POST",
        headers: myHeaders,
        body: urlencoded,
        redirect: "follow"
    };

    try {
        fetch(TOKEN_ENDPOINT, requestOptions)
            .then((response) => response.json())
            .then((result) => {
                saveEncryptedTokens(result);
                localStorage.setItem("token_expires_at", Date.now() + result.expires_in * 1000);
                console.log(result)
                window.location.reload();
            })
            .catch((error) => console.error(error));

    } catch (error) {
        console.error('❌ Login failed:', error.message);
    }
}

async function getUserInfo() {
  const accessToken = getDecryptedToken('eat');

  console.log(accessToken)
  
  if (!accessToken) {
    throw new Error('No access token available');
  }

  const response = await fetch(`${TRACKORA_BASE_URL}`, {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${accessToken}`,
      'Accept': 'application/json'
    }
  });

  fetch(`${TRACKORA_BASE_URL}`, {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${accessToken}`,
      'Accept': 'application/json'
    }
  })
  .then((response) => response.json())
  .then((result) => console.log(result))
  .catch((error) => console.error(error));

  if (!response.ok) {
    if (response.status === 401) {
      await refreshAccessToken();
      return getUserInfo();
    }
    throw new Error(`Failed to fetch user info: ${response.statusText}`);
  }

  return await response.json();
}

function refreshToken() {

    const storedRefreshToken = getDecryptedToken("encrypted_refresh_token");

    const myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/x-www-form-urlencoded");
    myHeaders.append("Authorization", "Basic Y2xpZW50OnNlY3JldA==");

    const urlencoded = new URLSearchParams();
    urlencoded.append("grant_type", "refresh_token");
    urlencoded.append("refresh_token", storedRefreshToken);

    const requestOptions = {
        method: "POST",
        headers: myHeaders,
        body: urlencoded,
        redirect: "follow"
    };

    fetch("http://localhost:9000/auth-service/oauth2/token", requestOptions)
        .then((response) => response.text())
        .then((result) => console.log(result))
        .catch((error) => console.error(error));
}

function handleLoginAttempt(email, password) {

    console.log("Attempting login with:");
    console.log(`Email: ${email}`);
    console.log(`Password: ${password}`);

    // 1. Simulate a successful login (e.g., after calling Firebase signInWithEmailAndPassword)
    const token = 'simulated-auth-token-' + new Date().getTime();
    localStorage.setItem('authToken', token);

    // // 2. Hide the modal
    // const loginModal = document.getElementById('login-modal');
    // if (loginModal) {
    //     hideLoginModal(loginModal);
    // }

    window.location.reload();



    // In a real app, you would redirect the user or load secured data now.
}

function logout() {
    localStorage.removeItem('eat');
    localStorage.removeItem('token_expires_at');
    localStorage.removeItem('ert');
    window.location.reload();
}

function createFormField(classAndId, labelText, inputType, inputId) {
    const fieldDiv = document.createElement('div');
    fieldDiv.className = `${classAndId} formFields`;

    const label = document.createElement('label');
    label.setAttribute('for', classAndId);
    label.textContent = labelText;

    const input = document.createElement('input');
    input.type = inputType;
    input.className = classAndId;
    input.id = inputId;

    fieldDiv.appendChild(label);
    fieldDiv.appendChild(input);
    return fieldDiv;
}

function createRememberMeCheckbox() {
    const rememberMeDiv = document.createElement('div');
    rememberMeDiv.className = 'rememberMe';

    const checkboxWrapper = document.createElement('div');
    checkboxWrapper.className = 'checkbox-wrapper-46';

    const checkboxInput = document.createElement('input');
    checkboxInput.type = 'checkbox';
    checkboxInput.id = 'cbx-46';
    checkboxInput.className = 'inp-cbx';

    const checkboxLabel = document.createElement('label');
    checkboxLabel.setAttribute('for', 'cbx-46');
    checkboxLabel.className = 'cbx';

    const svgContainer = document.createElement('span');

    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 12 10');
    svg.setAttribute('height', '10px');
    svg.setAttribute('width', '12px');

    const polyline = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
    polyline.setAttribute('points', '1.5 6 4.5 9 10.5 1');
    svg.appendChild(polyline);

    svgContainer.appendChild(svg);

    const textSpan = document.createElement('span');
    textSpan.textContent = 'Remember me';

    checkboxLabel.appendChild(svgContainer);
    checkboxLabel.appendChild(textSpan);

    checkboxWrapper.appendChild(checkboxInput);
    checkboxWrapper.appendChild(checkboxLabel);

    rememberMeDiv.appendChild(checkboxWrapper);

    return rememberMeDiv;
}

function createAdvancedLoginModal() {
    const modalOverlay = document.createElement('div');
    modalOverlay.id = 'login-modal';
    modalOverlay.className = 'modal-overlay';

    const loginPageContainer = document.createElement('div');
    loginPageContainer.className = 'loginPageContainer';

    const coverImage = document.createElement('div');
    coverImage.className = 'coverImage';
    const coverImageContainer = document.createElement('div');
    coverImageContainer.className = 'coverImageContainer';
    coverImageContainer.id = 'coverImageContainer';
    coverImage.appendChild(coverImageContainer);

    const loginFormDiv = document.createElement('div');
    loginFormDiv.className = 'loginForm';

    const welcomeText = document.createElement('div');
    welcomeText.className = 'welcomeText';
    welcomeText.textContent = 'Login required';

    const quotes = document.createElement('div');
    quotes.className = 'quotes';
    quotes.textContent = 'Enter your email and password to access your account';

    const form = document.createElement('form');
    form.id = 'loginForm';

    const emailField = createFormField('emailId', 'Email', 'text', 'loginMailId');
    const passwordField = createFormField('password', 'Password', 'password', 'loginPassword');

    const rememberNForgotpass = document.createElement('div');
    rememberNForgotpass.className = 'rememberNForgotpass';

    const rememberMeDiv = createRememberMeCheckbox();

    const forgotPassDiv = document.createElement('div');
    forgotPassDiv.className = 'forgotPass';
    const forgotPasswordBtn = document.createElement('button');
    forgotPasswordBtn.type = 'button';
    forgotPasswordBtn.className = 'forgotPassword';
    forgotPasswordBtn.id = 'forgotPasswordBtn';
    forgotPasswordBtn.textContent = 'Forgot password';
    forgotPassDiv.appendChild(forgotPasswordBtn);

    rememberNForgotpass.appendChild(rememberMeDiv);
    rememberNForgotpass.appendChild(forgotPassDiv);

    const submitBtn = document.createElement('button');
    submitBtn.type = 'submit';
    submitBtn.className = 'submitBtn';
    submitBtn.id = 'submitBtn';
    submitBtn.textContent = 'Login';

    form.appendChild(emailField);
    form.appendChild(passwordField);
    form.appendChild(rememberNForgotpass);
    form.appendChild(submitBtn);

    loginFormDiv.appendChild(welcomeText);
    loginFormDiv.appendChild(quotes);
    loginFormDiv.appendChild(form);

    loginPageContainer.appendChild(coverImage);
    loginPageContainer.appendChild(loginFormDiv);

    modalOverlay.appendChild(loginPageContainer);

    return modalOverlay;
}

function validateLogin(email, password) {




    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!password || password.length === 0) {
        alert('Password cannot be empty.');
        passwordInput.focus();
        return false;
    }

    if (!emailRegex.test(email)) {
        alert('Please enter a valid email address.');
        emailInput.focus();
        return false;
    }

    return true;
}

function checkUserType() {
    const userInfo = getUserInfo();
    if (userInfo.role === 'STUDENT') {
        document.body.style.display = 'block';
    } {
        
    }
}


document.addEventListener("DOMContentLoaded", () => {
    const userToken = localStorage.getItem('eat')
    if (!userToken) {
        document.body.innerHTML = '';
        const modalElement = createAdvancedLoginModal();
        document.body.appendChild(modalElement);

        const loginForm = document.getElementById('loginForm');

        loginForm.addEventListener('submit', function (event) {
            event.preventDefault();
            const emailInput = document.getElementById('loginMailId').value.trim();
            const passwordInput = document.getElementById('loginPassword').value;
            if (validateLogin(emailInput, passwordInput)) {
                loginAndGetToken(emailInput, passwordInput)
            } else {
                console.log('Enter email and password');
            }
        });
        

    } else {
        
    }
});


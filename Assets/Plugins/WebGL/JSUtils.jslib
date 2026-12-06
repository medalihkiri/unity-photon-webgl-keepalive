var plugin = {
    OpenTab : function(urlPtr)
    {
        var url = UTF8ToString(urlPtr);
        var iframe = document.createElement('iframe');
        iframe.src = url;

        // Set the iframe's actual resolution
        iframe.style.width = '960px';
        iframe.style.height = '570px';

        // Apply zoom instead of transform to scale down without quality loss
        iframe.style.zoom = '0.7'; // 700/840 = 0.8333

        // Positioning iframe on the screen 
        iframe.style.position = 'fixed';
        iframe.style.left = '450px';
        iframe.style.top = '2px';
        iframe.style.zIndex = '1000';

        // Add security permissions
        iframe.allow = "clipboard-read; clipboard-write; encrypted-media; web3;";
        iframe.sandbox = "allow-same-origin allow-scripts allow-popups allow-forms allow-top-navigation-by-user-activation";
        
        document.body.appendChild(iframe);

        // Create a close button
        var closeButton = document.createElement('button');
        closeButton.innerHTML = 'X';  // Text inside the button
        closeButton.style.position = 'absolute';
        closeButton.style.top = (2) + 'px';  // Positioning it slightly above the iframe
        closeButton.style.left = (700 + 300) + 'px'; // Adjusted for iframe's display size
        closeButton.style.zIndex = '1000'; // On top of the iframe
        closeButton.style.padding = '5px 10px';
        closeButton.style.fontSize = '16px';
        closeButton.style.backgroundColor = '#00008b'; // blue background for visibility
        closeButton.style.color = 'white';
        closeButton.style.border = 'none';
        closeButton.style.borderRadius = '12px';
        closeButton.style.cursor = 'pointer';  // Changes the cursor to pointer on hover

        // Hover effect for the close button
        closeButton.onmouseover = function() {
            closeButton.style.backgroundColor = '#000066';  // Darker blue when hovered
        };

        closeButton.onmouseout = function() {
            closeButton.style.backgroundColor = '#00008b';  // Revert back to the original color
        };

        // Close iframe when button is clicked
        closeButton.onclick = function() {
            document.body.removeChild(iframe);
            document.body.removeChild(closeButton);
        };

        // Append the close button to the body
        document.body.appendChild(closeButton);
    },

    CloseWebsiteIframe: function() {
        var iframes = document.getElementsByTagName('iframe');
        while (iframes.length > 0) {
            iframes[0].parentNode.removeChild(iframes[0]);
        }
	var buttons = document.getElementsByTagName('button');
        while (buttons.length > 0) {
            buttons[0].parentNode.removeChild(buttons[0]);
        }
    }
};
mergeInto(LibraryManager.library, plugin);

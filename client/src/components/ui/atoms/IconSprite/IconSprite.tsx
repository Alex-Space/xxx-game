export default function IconSprite() {
    return (
        <svg style={{ display: 'none' }} width="0" height="0">
            <defs>
                <symbol id="icon-settings" viewBox="0 0 24 24">
                    <title>Settings</title>
                    <path
                        d="M10.75 8.25H13.25V9.5H10.75V8.25ZM10.75 14.5H13.25V15.75H10.75V14.5ZM8.25 10.75H9.5V13.25H8.25V10.75ZM9.5 9.5H10.75V10.75H9.5V9.5ZM13.25 9.5H14.5V10.75H13.25V9.5ZM9.5 13.25H10.75V14.5H9.5V13.25ZM13.25 13.25H14.5V14.5H13.25V13.25ZM14.5 10.75H15.75V13.25H14.5V10.75ZM9.5 3.25H10.75V5.75H9.5V3.25ZM13.25 3.25H14.5V5.75H13.25V3.25ZM10.75 2H13.25V3.25H10.75V2ZM7 4.5H8.25V5.75H7V4.5ZM14.5 5.75H15.75V7H14.5V5.75ZM18.25 4.5H19.5V5.75H18.25V4.5ZM19.5 5.75H20.75V7H19.5V5.75ZM18.25 7H19.5V8.25H18.25V7ZM5.75 3.25H7V4.5H5.75V3.25ZM4.5 4.5H5.75V5.75H4.5V4.5ZM4.5 7H5.75V8.25H4.5V7ZM3.25 5.75H4.5V7H3.25V5.75ZM15.75 4.5H17V5.75H15.75V4.5ZM17 3.25H18.25V4.5H17V3.25ZM8.25 5.75H9.5V7H8.25V5.75ZM2 10.75H3.25V13.25H2V10.75ZM3.25 9.5H5.75V10.75H3.25V9.5ZM3.25 13.25H5.75V14.5H3.25V13.25ZM22 10.75V13.25H20.75V10.75H22ZM20.75 9.5V10.75H18.25V9.5H20.75ZM20.75 13.25V14.5H18.25V13.25H20.75ZM5.75 8.25H7V9.5H5.75V8.25ZM17 8.25H18.25V9.5H17V8.25ZM9.5 20.75V18.25H10.75V20.75H9.5ZM13.25 20.75V18.25H14.5V20.75H13.25ZM10.75 22V20.75H13.25V22H10.75ZM7 19.5V18.25H8.25V19.5H7ZM14.5 18.25V17H15.75V18.25H14.5ZM18.25 19.5V18.25H19.5V19.5H18.25ZM19.5 18.25V17H20.75V18.25H19.5ZM18.25 17V15.75H19.5V17H18.25ZM5.75 20.75V19.5H7V20.75H5.75ZM4.5 19.5V18.25H5.75V19.5H4.5ZM4.5 17V15.75H5.75V17H4.5ZM3.25 18.25V17H4.5V18.25H3.25ZM15.75 19.5V18.25H17V19.5H15.75ZM17 20.75V19.5H18.25V20.75H17ZM8.25 18.25V17H9.5V18.25H8.25ZM5.75 15.75V14.5H7V15.75H5.75ZM17 15.75V14.5H18.25V15.75H17Z"
                        fill="currentColor"
                    />
                </symbol>

                <symbol id="icon-comment" viewBox="0 0 24 24">
                    <path
                        d="M22.0002 2.00006H2.00024V4H2V16H4V4.00006H20V16H12V18H10V20H8V18H8.00024V16H8V16H6V16H2.00024V18H6V22H8H10V20H12V18H22V16V4.00006H22.0002V2.00006Z"
                        fill="currentColor"
                    />
                </symbol>

                <symbol id="icon-home" viewBox="0 0 24 24">
                    <path
                        d="M14 2h-4v2H8v2H6v2H4v2H2v2h2v10h7v-6h2v6h7V12h2v-2h-2V8h-2V6h-2V4h-2V2zm0 2v2h2v2h2v2h2v2h-2v8h-3v-6H9v6H6v-8H4v-2h2V8h2V6h2V4h4z"
                        fill="currentColor"
                    />
                </symbol>

                <symbol id="icon-user" viewBox="0 0 24 24">
                    <path
                        d="M15 2H9v2H7v6h2V4h6V2zm0 8H9v2h6v-2zm0-6h2v6h-2V4zM4 16h2v-2h12v2H6v4h12v-4h2v6H4v-6z"
                        fill="currentColor"
                    />
                </symbol>

                <symbol id="icon-mail" viewBox="0 0 24 24">
                    <path
                        d="M22 4H2v16h20V4zM4 18V6h16v12H4zM8 8H6v2h2v2h2v2h4v-2h2v-2h2V8h-2v2h-2v2h-4v-2H8V8z"
                        fill="currentColor"
                    />
                </symbol>

                <symbol id="icon-loader" viewBox="0 0 24 24">
                    <style>
                        {`
                        .loader-line {
                            fill: currentColor;
                            opacity: 1;
                            animation: loader-spin 1.2s linear infinite;
                        }
                        .loader-line:nth-child(2) { animation-delay: 0s; }
                        .loader-line:nth-child(3) { animation-delay: 0.1s; }
                        .loader-line:nth-child(4) { animation-delay: 0.2s; }
                        .loader-line:nth-child(5) { animation-delay: 0.3s; }
                        .loader-line:nth-child(6) { animation-delay: 0.4s; }
                        .loader-line:nth-child(7) { animation-delay: 0.5s; }
                        .loader-line:nth-child(8) { animation-delay: 0.6s; }
                        .loader-line:nth-child(9) { animation-delay: 0.7s; }
                        .loader-line:nth-child(10) { animation-delay: 0.8s; }
                        .loader-line:nth-child(11) { animation-delay: 0.9s; }
                        .loader-line:nth-child(12) { animation-delay: 1.0s; }
                        .loader-line:nth-child(13) { animation-delay: 1.1s; }
                        
                        @keyframes loader-spin {
                            0%, 70%, 100% { 
                                opacity: 1;
                                fill: currentColor;
                            }
                            20% { 
                                opacity: 1;
                                fill: #d9ab22;
                            }
                        }
                        `}
                    </style>
                    <rect className="loader-line" x="11" y="2" width="2" height="6" />
                    <rect className="loader-line" x="11" y="16" width="2" height="6" />
                    <rect className="loader-line" x="16" y="11" width="6" height="2" />
                    <rect className="loader-line" x="2" y="11" width="6" height="2" />
                    <rect className="loader-line" x="15.5" y="6.5" width="2" height="2" />
                    <rect className="loader-line" x="17.5" y="4.5" width="2" height="2" />
                    <rect className="loader-line" x="6.5" y="6.5" width="2" height="2" />
                    <rect className="loader-line" x="4.5" y="4.5" width="2" height="2" />
                    <rect className="loader-line" x="15.5" y="15.5" width="2" height="2" />
                    <rect className="loader-line" x="17.5" y="17.5" width="2" height="2" />
                    <rect className="loader-line" x="6.5" y="15.5" width="2" height="2" />
                    <rect className="loader-line" x="4.5" y="17.5" width="2" height="2" />
                </symbol>

                <symbol id="icon-forward" viewBox="0 0 24 24">
                    <path d="M14 5h-2v4H6v2H4v6h2v-2h6v4h2v-2h2v-2h2v-2h2v-2h-2V9h-2V7h-2V5z" fill="currentColor" />
                </symbol>
            </defs>
        </svg>
    );
}

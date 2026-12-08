declare namespace HTMLEncoderDecoder {
    /**
     * Decodes an encoded string.
     *
     * @param input The encoded string.
     * @returns The decoded string.
     */
    function decode(input: string): string;

    /**
     * Encodes a string.
     *
     * @param input The string that must be encoded.
     * @returns The encoded string.
     */
    function encode(input: string): string;
}

export = HTMLEncoderDecoder;
